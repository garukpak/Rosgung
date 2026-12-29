'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DeliveryArea, ShippingAddress } from '@/data/checkout';
import { useStore } from '@/context/StoreContext';
import { RevealSection } from '@/components/RevealSection';

interface AddressFormState {
  label: string;
  area: DeliveryArea;
  street: string;
  phone: string;
  note: string;
  setAsPrimary: boolean;
}

const EMPTY_FORM: AddressFormState = {
  label: '',
  area: 'dki',
  street: '',
  phone: '',
  note: '',
  setAsPrimary: false,
};

export default function AddressListPage() {
  const {
    t,
    addresses,
    selectedAddress,
    setSelectedAddressId,
    addAddress,
    updateAddress,
    deleteAddress,
    showToast,
  } = useStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AddressFormState>(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  function openAddModal() {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, setAsPrimary: addresses.length === 0 });
    setFormError('');
    setIsModalOpen(true);
  }

  function openEditModal(addr: ShippingAddress) {
    setEditingId(addr.id);
    setForm({
      label: addr.label,
      area: addr.area,
      street: addr.street,
      phone: addr.phone,
      note: addr.note,
      setAsPrimary: addr.id === selectedAddress.id,
    });
    setFormError('');
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingId(null);
    setFormError('');
  }

  function handleSaveAddress(event: React.FormEvent) {
    event.preventDefault();
    if (!form.label.trim() || !form.street.trim() || !form.phone.trim()) {
      setFormError(t.addrErrRequired);
      return;
    }

    const payload = {
      label: form.label.trim(),
      area: form.area,
      street: form.street.trim(),
      phone: form.phone.trim(),
      note: form.note.trim() || '-',
    };

    if (editingId) {
      updateAddress(editingId, payload, form.setAsPrimary);
      showToast(t.addrUpdatedToast);
    } else {
      addAddress(payload, form.setAsPrimary);
      showToast(t.addrAddedToast);
    }

    closeModal();
  }

  function handleDelete(id: string) {
    if (addresses.length <= 1) return;
    if (window.confirm(t.addrDeleteConfirm)) {
      deleteAddress(id);
      showToast(t.addrDeletedToast);
    }
  }

  function handleSetPrimary(id: string) {
    setSelectedAddressId(id);
    showToast(t.addrPrimaryToast);
  }

  return (
    <main className="container account-main">
      <RevealSection className="address-page-header">
        <div className="history-header-row notif-page-title-group">
          <Link href="/" className="cart-back-btn" aria-label={t.backToHomeBtn}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </Link>
          <svg
            className="cart-heading-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <h1 className="cart-heading">{t.addrPageTitle}</h1>
        </div>

        <button type="button" className="address-add-btn" onClick={openAddModal}>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span>{t.addrAddNewBtn}</span>
        </button>
      </RevealSection>

      {/* Daftar Kartu Alamat */}
      <RevealSection className="address-cards-list" delay={1}>
        {addresses.map((addr) => {
          const isPrimary = addr.id === selectedAddress.id;
          return (
            <article
              key={addr.id}
              className={`address-manage-card${isPrimary ? ' is-primary' : ''}`}
            >
              <div className="address-manage-top">
                <div className="address-manage-badges">
                  <h2 className="address-manage-label">{addr.label}</h2>
                  <span className="address-area-chip">
                    {addr.area === 'dki' ? t.areaDki : t.areaOutsideDki}
                  </span>
                  {isPrimary && (
                    <span className="address-primary-badge">{t.addrPrimaryBadge}</span>
                  )}
                </div>
              </div>

              <div className="address-manage-body">
                <p className="address-manage-street">{addr.street}</p>
                <p className="address-manage-phone">{addr.phone}</p>
                {addr.note && addr.note !== '-' && (
                  <p className="address-manage-note">
                    <strong>{t.additionalInfoLabel}</strong> {addr.note}
                  </p>
                )}
              </div>

              <div className="address-manage-actions">
                {!isPrimary && (
                  <button
                    type="button"
                    className="address-action-primary"
                    onClick={() => handleSetPrimary(addr.id)}
                  >
                    {t.addrSetPrimaryBtn}
                  </button>
                )}
                <button
                  type="button"
                  className="address-action-btn"
                  onClick={() => openEditModal(addr)}
                >
                  {t.addrEditBtn}
                </button>
                {addresses.length > 1 && (
                  <button
                    type="button"
                    className="address-action-btn address-action-delete"
                    onClick={() => handleDelete(addr.id)}
                  >
                    {t.addrDeleteBtn}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </RevealSection>

      {/* Modal Add New Address / Edit Address */}
      {isModalOpen && (
        <div
          className="modal-backdrop is-visible"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            className="cart-modal address-form-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="addr-form-modal-title"
          >
            <button
              type="button"
              className="cart-modal-close"
              aria-label="Tutup"
              onClick={closeModal}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>

            <div className="address-form-modal-body">
              <h2 className="address-modal-title" id="addr-form-modal-title">
                {editingId ? t.addrModalEditTitle : t.addrModalAddTitle}
              </h2>

              {formError && (
                <div className="form-alert form-alert-error" role="alert">
                  {formError}
                </div>
              )}

              <form className="account-form" onSubmit={handleSaveAddress} noValidate>
                <div className="form-field">
                  <label htmlFor="addr-label" className="form-label">
                    {t.addrLabelField}
                  </label>
                  <input
                    id="addr-label"
                    type="text"
                    className="form-input"
                    placeholder={t.addrLabelPlaceholder}
                    value={form.label}
                    onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
                  />
                </div>

                <div className="form-field">
                  <span className="form-label">{t.addrAreaField}</span>
                  <div className="area-toggle-group" role="group" aria-label={t.addrAreaField}>
                    <button
                      type="button"
                      className={`area-toggle-btn${form.area === 'dki' ? ' is-selected' : ''}`}
                      onClick={() => setForm((f) => ({ ...f, area: 'dki' }))}
                    >
                      {t.areaDki}
                    </button>
                    <button
                      type="button"
                      className={`area-toggle-btn${form.area === 'luar-dki' ? ' is-selected' : ''}`}
                      onClick={() => setForm((f) => ({ ...f, area: 'luar-dki' }))}
                    >
                      {t.areaOutsideDki}
                    </button>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="addr-street" className="form-label">
                    {t.addrStreetField}
                  </label>
                  <textarea
                    id="addr-street"
                    className="form-textarea"
                    rows={3}
                    placeholder={t.addrStreetPlaceholder}
                    value={form.street}
                    onChange={(e) => setForm((f) => ({ ...f, street: e.target.value }))}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="addr-phone" className="form-label">
                    {t.addrPhoneField}
                  </label>
                  <input
                    id="addr-phone"
                    type="tel"
                    className="form-input"
                    placeholder={t.addrPhonePlaceholder}
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="addr-note" className="form-label">
                    {t.addrNoteField}
                  </label>
                  <input
                    id="addr-note"
                    type="text"
                    className="form-input"
                    placeholder={t.addrNotePlaceholder}
                    value={form.note}
                    onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
                  />
                </div>

                <label className="form-checkbox-row" htmlFor="addr-primary-check">
                  <input
                    id="addr-primary-check"
                    type="checkbox"
                    checked={form.setAsPrimary}
                    onChange={(e) => setForm((f) => ({ ...f, setAsPrimary: e.target.checked }))}
                  />
                  <span>{t.addrSetPrimaryCheck}</span>
                </label>

                <div className="account-form-actions">
                  <button type="submit" className="account-btn-primary">
                    {t.addrSaveBtn}
                  </button>
                  <button type="button" className="account-btn-secondary" onClick={closeModal}>
                    {t.cpCancelBtn}
                  </button>
                </div>
              </form>
            </div>

            <div className="cart-modal-accent" aria-hidden="true" />
          </div>
        </div>
      )}
    </main>
  );
}

