"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import API_BASE_URL from "../config"
import ModalConfirm from "./ModalConfirm"
import { useToast } from "./ToastContext"
import ModernDatePicker from "./ModernDatePicker"

export default function CompteList({ refreshTrigger, newAccount }) {
    const [comptes, setComptes] = useState([])
    const [loading, setLoading] = useState(false)
    const [searchId, setSearchId] = useState("")
    const [filteredComptes, setFilteredComptes] = useState([])
    const [editingCompte, setEditingCompte] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [confirmDeleteId, setConfirmDeleteId] = useState(null)
    const showToast = useToast()

    const fetchComptes = async () => {
        setLoading(true)
        try {
            const response = await axios.get(`${API_BASE_URL}/comptes`)
            const data = Array.isArray(response.data) ? response.data : [response.data]
            setComptes(data)
            setFilteredComptes(data)
        } catch (error) {
            showToast("Erreur du chargement", "error")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (newAccount) {
            setComptes((prev) => [newAccount, ...prev])
            setFilteredComptes((prev) => [newAccount, ...prev])
        }
    }, [newAccount])

    useEffect(() => {
        fetchComptes()
    }, [refreshTrigger]) // eslint-disable-line react-hooks/exhaustive-deps

    const handleSearchChange = (e) => {
        const value = e.target.value
        setSearchId(value)
        if (!value.trim()) {
            setFilteredComptes(comptes)
        } else {
            const filtered = comptes.filter((compte) =>
                compte.id?.toString().includes(value)
            )
            setFilteredComptes(filtered)
        }
    }

    const handleClearSearch = () => {
        setSearchId("")
        setFilteredComptes(comptes)
    }

    const handleEditClick = (compte) => {
        setEditingCompte(compte)
        setShowModal(true)
    }

    const handleDelete = (id) => {
        setConfirmDeleteId(id)
    }

    const performDelete = async (id) => {
        try {
            await axios.delete(`${API_BASE_URL}/comptes/${id}`)
            setComptes((prev) => prev.filter((c) => c.id !== id))
            setFilteredComptes((prev) => prev.filter((c) => c.id !== id))
            showToast("Compte supprimé", "success")
        } catch (error) {
            showToast("Erreur suppression", "error")
        } finally {
            setConfirmDeleteId(null)
        }
    }

    return (
        <div className="list-container">
            <div className="search-section">
                <div className="search-input-wrapper">
                    <i className="bi bi-search"></i>
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Rechercher..."
                        value={searchId}
                        onChange={handleSearchChange}
                    />
                </div>
                {searchId && (
                    <button className="btn-clear" onClick={handleClearSearch}>
                        <i className="bi bi-x-circle"></i>
                    </button>
                )}
                <div className="account-count">
                    <i className="bi bi-pie-chart"></i> {filteredComptes.length}
                </div>
            </div>

            {loading ? (
                <div className="loading-container">
                    <div className="spinner"></div>
                </div>
            ) : !filteredComptes.length ? (
                <div className="empty-state">
                    <i className="bi bi-inbox"></i>
                    <p>Aucun compte</p>
                </div>
            ) : (
                <div className="table-wrapper">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Solde</th>
                                <th>Date</th>
                                <th>Type</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredComptes.map((compte) => (
                                <tr key={compte.id}>
                                    <td><span className="id-badge">{compte.id}</span></td>
                                    <td><span className="balance">€{compte.solde?.toFixed(2)}</span></td>
                                    <td><span className="date-cell">{compte.dateCreation}</span></td>
                                    <td><span className={`type-badge type-${compte.type.toLowerCase()}`}>{compte.type === 'EPARGNE' ? '💰' : '💳'} {compte.type}</span></td>
                                    <td>
                                        <div className="actions-cell">
                                            <button className="btn-action btn-edit" onClick={() => handleEditClick(compte)}><i className="bi bi-pencil"></i></button>
                                            <button className="btn-action btn-delete" onClick={() => handleDelete(compte.id)}><i className="bi bi-trash"></i></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && editingCompte && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3><i className="bi bi-pencil-square"></i> Éditer</h3>
                            <button className="modal-close-btn" onClick={() => setShowModal(false)}><i className="bi bi-x-lg"></i></button>
                        </div>
                        <div className="modal-body">
                            <EditForm compte={editingCompte} onSuccess={() => { setEditingCompte(null); setShowModal(false); fetchComptes(); showToast("Mis à jour", "success"); }} />
                        </div>
                    </div>
                </div>
            )}

            <ModalConfirm visible={!!confirmDeleteId} title="Supprimer" message="Êtes-vous sûr ?" onCancel={() => setConfirmDeleteId(null)} onConfirm={() => performDelete(confirmDeleteId)} />
        </div>
    )
}

function EditForm({ compte, onSuccess }) {
    const [formData, setFormData] = useState({ solde: compte.solde?.toString() || "", dateCreation: compte.dateCreation || "", type: compte.type || "" })
    const [loading, setLoading] = useState(false)
    const showToast = useToast()

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            await axios.put(`${API_BASE_URL}/comptes/${compte.id}`, formData)
            onSuccess()
        } catch (error) {
            showToast("Erreur", "error")
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="form-container">
            <div className="form-group">
                <label className="form-label"><i className="bi bi-cash-coin"></i> Solde</label>
                <div className="form-input-wrapper">
                    <span className="input-prefix">€</span>
                    <input type="number" step="0.01" name="solde" className="form-input" value={formData.solde} onChange={handleChange} required />
                </div>
            </div>
            <div className="form-group">
                <label className="form-label"><i className="bi bi-calendar-event"></i> Date</label>
                <ModernDatePicker
                    value={formData.dateCreation}
                    onChange={handleChange}
                    name="dateCreation"
                    placeholder="Sélectionner une date..."
                />
            </div>
            <div className="form-group">
                <label className="form-label"><i className="bi bi-card-list"></i> Type</label>
                <select name="type" className="form-input form-select" value={formData.type} onChange={handleChange} required>
                    <option value="">Choisir</option>
                    <option value="COURANT">💳 COURANT</option>
                    <option value="EPARGNE">💰 EPARGNE</option>
                </select>
            </div>
            <button type="submit" className="btn-submit" disabled={loading}>{loading ? "..." : <><i className="bi bi-check-circle"></i> OK</>}</button>
        </form>
    )
}
