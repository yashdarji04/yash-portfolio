import React, { useEffect, useRef, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Tag } from 'primereact/tag';
import { Dropdown } from 'primereact/dropdown';
import { Toast } from 'primereact/toast';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';

import AdminLayout from '../layout/AdminLayout';
import {
  getMessages,
  markAsRead,
  markAsArchived,
  deleteMessage,
} from '../../../services/api';

const STATUS_OPTIONS = [
  { label: 'All Statuses', value: 'All' },
  { label: 'New', value: 'New' },
  { label: 'Read', value: 'Read' },
  { label: 'Archived', value: 'Archived' },
];

const STATUS_SEVERITY = {
  New: 'danger',
  Read: 'info',
  Archived: 'secondary',
};

const AdminMessages = () => {
  const toast = useRef(null);
  const dt = useRef(null);

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalRecords, setTotalRecords] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);

  const [globalFilter, setGlobalFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [viewVisible, setViewVisible] = useState(false);
  const [viewMessage, setViewMessage] = useState(null);

  const loadMessages = async () => {
    setLoading(true);
    try {
      const params = {};
      if (statusFilter && statusFilter !== 'All') params.status = statusFilter;
      if (globalFilter) params.search = globalFilter;

      const res = await getMessages(params);
      setMessages(res.data.data || []);
      setTotalRecords(res.data.total || 0);
      setUnreadCount(res.data.unread || 0);
    } catch {
      toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to load messages', life: 3000 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => { loadMessages(); }, 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [globalFilter]);

  const handleView = async (msg) => {
    setViewMessage(msg);
    setViewVisible(true);

    if (msg.status === 'New') {
      try {
        await markAsRead(msg._id);
        setMessages((prev) =>
          prev.map((m) => (m._id === msg._id ? { ...m, status: 'Read' } : m))
        );
        setViewMessage((prev) => (prev ? { ...prev, status: 'Read' } : null));
        setUnreadCount((prev) => Math.max(0, prev - 1));
      } catch {
        // non-critical
      }
    }
  };

  const handleMarkRead = async (msg) => {
    try {
      await markAsRead(msg._id);
      setMessages((prev) => prev.map((m) => (m._id === msg._id ? { ...m, status: 'Read' } : m)));
      if (msg.status === 'New') setUnreadCount((prev) => Math.max(0, prev - 1));
      toast.current?.show({ severity: 'success', summary: 'Marked as Read', life: 2500 });
    } catch {
      toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to mark as read', life: 3000 });
    }
  };

  const handleArchive = async (msg) => {
    try {
      await markAsArchived(msg._id);
      setMessages((prev) => prev.map((m) => (m._id === msg._id ? { ...m, status: 'Archived' } : m)));
      toast.current?.show({ severity: 'info', summary: 'Message Archived', life: 2500 });
    } catch {
      toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to archive', life: 3000 });
    }
  };

  const confirmDelete = (msg) => {
    confirmDialog({
      message: `Permanently delete the message from "${msg.name}"?`,
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      acceptClassName: 'p-button-danger',
      accept: async () => {
        try {
          await deleteMessage(msg._id);
          setMessages((prev) => prev.filter((m) => m._id !== msg._id));
          setTotalRecords((prev) => prev - 1);
          if (msg.status === 'New') setUnreadCount((prev) => Math.max(0, prev - 1));
          if (viewMessage?._id === msg._id) setViewVisible(false);
          toast.current?.show({ severity: 'success', summary: 'Message Deleted', life: 2500 });
        } catch {
          toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Delete failed', life: 3000 });
        }
      },
    });
  };

  const nameBodyTemplate = (row) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', overflow: 'hidden' }}>
      {row.status === 'New' && (
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: '#ef4444',
            display: 'inline-block',
            flexShrink: 0,
          }}
          title="New Message"
        />
      )}
      <span
        style={{
          fontWeight: row.status === 'New' ? 700 : 600,
          color: 'var(--adm-text)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
        title={row.name}
      >
        {row.name}
      </span>
    </div>
  );

  const emailBodyTemplate = (row) => (
    <a
      href={`mailto:${row.email}`}
      style={{
        color: 'var(--adm-primary-light)',
        textDecoration: 'none',
        fontWeight: 600,
        fontSize: '0.86rem',
        display: 'block',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}
      title={`Send email to ${row.email}`}
    >
      {row.email}
    </a>
  );

  const subjectBodyTemplate = (row) => (
    <span
      style={{
        fontWeight: 600,
        color: 'var(--adm-text)',
        fontSize: '0.88rem',
        display: 'block',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}
      title={row.subject}
    >
      {row.subject}
    </span>
  );

  const previewBodyTemplate = (row) => (
    <span
      style={{
        color: 'var(--adm-text-secondary)',
        fontSize: '0.85rem',
        display: 'block',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}
      title={row.message}
    >
      {row.message}
    </span>
  );

  const dateBodyTemplate = (row) => (
    <div style={{ lineHeight: 1.25 }}>
      <div style={{ color: 'var(--adm-text)', fontSize: '0.8rem', fontWeight: 600 }}>
        {new Date(row.createdAt).toLocaleDateString('en-US', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })}
      </div>
      <div style={{ color: 'var(--adm-text-muted)', fontSize: '0.74rem' }}>
        {new Date(row.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
      </div>
    </div>
  );

  const statusBodyTemplate = (row) => (
    <div style={{ textAlign: 'center' }}>
      <Tag
        value={row.status}
        severity={STATUS_SEVERITY[row.status] || 'info'}
        style={{ fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.02em', padding: '0.18rem 0.55rem' }}
      />
    </div>
  );

  const actionsBodyTemplate = (row) => (
    <div className="msg-row-actions">
      <button
        type="button"
        className="msg-act-btn act-view"
        title="View Full Message"
        onClick={() => handleView(row)}
      >
        <i className="pi pi-eye" />
      </button>

      {row.status !== 'Read' ? (
        <button
          type="button"
          className="msg-act-btn act-read"
          title="Mark as Read"
          onClick={() => handleMarkRead(row)}
        >
          <i className="pi pi-check" />
        </button>
      ) : (
        <span style={{ width: 30, height: 30, display: 'inline-block' }} />
      )}

      {row.status !== 'Archived' ? (
        <button
          type="button"
          className="msg-act-btn act-archive"
          title="Archive Message"
          onClick={() => handleArchive(row)}
        >
          <i className="pi pi-inbox" />
        </button>
      ) : (
        <span style={{ width: 30, height: 30, display: 'inline-block' }} />
      )}

      <button
        type="button"
        className="msg-act-btn act-delete"
        title="Delete Message"
        onClick={() => confirmDelete(row)}
      >
        <i className="pi pi-trash" />
      </button>
    </div>
  );

  const viewDialogFooter = (
    <div style={{ display: 'flex', gap: '0.65rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
      {viewMessage?.status !== 'Archived' && (
        <Button
          label="Archive"
          icon="pi pi-inbox"
          className="p-button-outlined p-button-secondary p-button-sm"
          onClick={() => {
            handleArchive(viewMessage);
            setViewVisible(false);
          }}
        />
      )}
      <Button
        label="Delete"
        icon="pi pi-trash"
        className="p-button-outlined p-button-danger p-button-sm"
        onClick={() => confirmDelete(viewMessage)}
      />
      <Button
        label="Close"
        icon="pi pi-times"
        className="p-button-sm"
        onClick={() => setViewVisible(false)}
      />
    </div>
  );

  const rowClass = (row) => ({ 'new-message-row': row.status === 'New' });

  return (
    <AdminLayout title="Contact Messages">
      <Toast ref={toast} position="top-right" />
      <ConfirmDialog />

      <style>{`
        .new-message-row { background: rgba(99, 102, 241, 0.05) !important; }
      `}</style>

      <div className="msg-table-card">
        <div className="msg-table-header">
          <div className="msg-table-title-wrap">
            <div className="msg-table-icon">
              <i className="pi pi-inbox" />
            </div>
            <div>
              <h2 className="msg-table-title">
                Contact Messages
                {unreadCount > 0 && (
                  <span className="msg-unread-badge">
                    <span className="msg-unread-dot" />
                    {unreadCount} New
                  </span>
                )}
              </h2>
            </div>
          </div>

          <div className="msg-table-actions-bar">
            <div className="msg-search-box">
              <i className="pi pi-search msg-search-icon" />
              <input
                type="text"
                className="msg-search-input"
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
                placeholder="Search name, email, subject..."
              />
              {globalFilter && (
                <button
                  type="button"
                  className="msg-search-clear"
                  onClick={() => setGlobalFilter('')}
                  title="Clear search"
                >
                  <i className="pi pi-times" />
                </button>
              )}
            </div>

            <Dropdown
              value={statusFilter}
              options={STATUS_OPTIONS}
              onChange={(e) => setStatusFilter(e.value)}
              placeholder="Status"
              className="msg-status-dropdown"
            />

            <button
              type="button"
              className="msg-refresh-btn"
              onClick={loadMessages}
              disabled={loading}
              title="Refresh messages list"
            >
              <i className={`pi pi-refresh ${loading ? 'pi-spin' : ''}`} />
            </button>
          </div>
        </div>

        <div className="msg-table-container">
          <DataTable
            ref={dt}
            value={messages}
            loading={loading}
            rowClassName={rowClass}
            paginator
            rows={10}
            rowsPerPageOptions={[5, 10, 25, 50]}
            totalRecords={totalRecords}
            emptyMessage={
              <div style={{ padding: '3.5rem 1rem', textAlign: 'center', color: 'var(--adm-text-muted)' }}>
                <i
                  className="pi pi-inbox"
                  style={{ fontSize: '2.5rem', display: 'block', marginBottom: '0.6rem', opacity: 0.45 }}
                />
                <strong style={{ color: 'var(--adm-text)', fontSize: '1.05rem' }}>No messages found</strong>
                <p style={{ marginTop: '0.35rem', fontSize: '0.88rem' }}>
                  {statusFilter !== 'All'
                    ? `No messages with status "${statusFilter}". Try selecting "All Statuses".`
                    : 'When visitors submit the portfolio contact form, their messages will appear here.'}
                </p>
              </div>
            }
            sortField="createdAt"
            sortOrder={-1}
            style={{ fontSize: '0.9rem' }}
          >
            <Column header="Name" body={nameBodyTemplate} sortable sortField="name" style={{ width: '15%' }} />
            <Column header="Email" body={emailBodyTemplate} sortable sortField="email" style={{ width: '18%' }} />
            <Column header="Subject" body={subjectBodyTemplate} sortable sortField="subject" style={{ width: '15%' }} />
            <Column header="Message Preview" body={previewBodyTemplate} style={{ width: '22%' }} />
            <Column header="Date" body={dateBodyTemplate} sortable sortField="createdAt" style={{ width: '11%' }} />
            <Column
              header="Status"
              body={statusBodyTemplate}
              sortable
              sortField="status"
              style={{ width: '9%', textAlign: 'center' }}
            />
            <Column header="Actions" body={actionsBodyTemplate} style={{ width: '10%', textAlign: 'center' }} />
          </DataTable>
        </div>
      </div>

      <Dialog
        header={
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: '8px',
                background: 'rgba(99, 102, 241, 0.14)',
                color: '#6366f1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.95rem',
              }}
            >
              <i className="pi pi-envelope" />
            </div>
            <span style={{ fontWeight: 700, fontSize: '1.05rem' }}>Message Details</span>
          </div>
        }
        visible={viewVisible}
        onHide={() => setViewVisible(false)}
        footer={viewDialogFooter}
        style={{ width: '560px', maxWidth: '95vw' }}
        breakpoints={{ '960px': '90vw', '640px': '95vw' }}
        draggable={false}
        resizable={false}
      >
        {viewMessage && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '0.25rem 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={detailBoxStyle}>
                <label style={fieldLabelStyle}>Visitor Name</label>
                <div style={fieldValueStyle}>{viewMessage.name}</div>
              </div>
              <div style={detailBoxStyle}>
                <label style={fieldLabelStyle}>Personal Email</label>
                <div style={fieldValueStyle}>
                  <a
                    href={`mailto:${viewMessage.email}`}
                    style={{ color: '#4f46e5', textDecoration: 'none', fontWeight: 700 }}
                  >
                    {viewMessage.email}
                  </a>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={detailBoxStyle}>
                <label style={fieldLabelStyle}>Subject</label>
                <div style={{ ...fieldValueStyle, fontWeight: 700 }}>{viewMessage.subject}</div>
              </div>
              <div style={detailBoxStyle}>
                <label style={fieldLabelStyle}>Submitted At</label>
                <div style={fieldValueStyle}>
                  {new Date(viewMessage.createdAt).toLocaleDateString('en-US', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                  <br />
                  <span style={{ opacity: 0.7, fontSize: '0.82rem', fontWeight: 500 }}>
                    {new Date(viewMessage.createdAt).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: true,
                    })}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label style={fieldLabelStyle}>Status</label>
              <div style={{ marginTop: '0.25rem' }}>
                <Tag
                  value={viewMessage.status}
                  severity={STATUS_SEVERITY[viewMessage.status] || 'info'}
                  style={{ fontWeight: 700 }}
                />
              </div>
            </div>

            <div>
              <label style={fieldLabelStyle}>Complete Message</label>
              <div
                style={{
                  marginTop: '0.35rem',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '1rem 1.15rem',
                  whiteSpace: 'pre-wrap',
                  fontSize: '0.93rem',
                  lineHeight: 1.7,
                  color: '#0f172a',
                  maxHeight: '230px',
                  overflowY: 'auto',
                }}
              >
                {viewMessage.message}
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </AdminLayout>
  );
};

const detailBoxStyle = {
  background: '#f8fafc',
  padding: '0.75rem 0.95rem',
  borderRadius: '10px',
  border: '1px solid #e2e8f0',
};

const fieldLabelStyle = {
  display: 'block',
  fontSize: '0.7rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
  color: '#64748b',
  marginBottom: '0.2rem',
};

const fieldValueStyle = {
  fontSize: '0.92rem',
  fontWeight: 600,
  color: '#0f172a',
  lineHeight: 1.4,
  wordBreak: 'break-word',
};

export default AdminMessages;
