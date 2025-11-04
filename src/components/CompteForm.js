"use client"

import { useState } from "react"
import axios from "axios"
import API_BASE_URL from "../config"
import { useToast } from "./ToastContext"
import ModernDatePicker from "./ModernDatePicker"

function CompteForm({ onAccountCreated }) {
    const [compte, setCompte] = useState({ solde: "", dateCreation: "", type: "" })
    const [loading, setLoading] = useState(false)
    const showToast = useToast()

    const handleChange = (e) => {
        setCompte({ ...compte, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        axios
            .post(`${API_BASE_URL}/comptes`, compte)
            .then((response) => {
                showToast("Compte créé avec succès!", "success")
                setCompte({ solde: "", dateCreation: "", type: "" })
                if (onAccountCreated) {
                    onAccountCreated(response.data)
                }
            })
            .catch((error) => {
                console.error(error)
                showToast("Erreur lors de la création du compte", "error")
            })
            .finally(() => setLoading(false))
    }

    return (
        <form onSubmit={handleSubmit} className="form-container">
            {/* Solde */}
            <div className="form-group">
                <label className="form-label">
                    <i className="bi bi-cash-coin"></i> Solde (€)
                </label>
                <div className="form-input-wrapper">
                    <span className="input-prefix">€</span>
                    <input
                        type="number"
                        step="0.01"
                        name="solde"
                        className="form-input"
                        placeholder="0.00"
                        onChange={handleChange}
                        value={compte.solde}
                        required
                    />
                </div>
            </div>

            {/* Date de création */}
            <div className="form-group">
                <label className="form-label">
                    <i className="bi bi-calendar-event"></i> Date de création
                </label>
                <ModernDatePicker
                    value={compte.dateCreation}
                    onChange={handleChange}
                    name="dateCreation"
                    placeholder="Choisir la date de création..."
                />
            </div>

            {/* Type de compte */}
            <div className="form-group">
                <label className="form-label">
                    <i className="bi bi-card-list"></i> Type de compte
                </label>
                <select
                    name="type"
                    className="form-input form-select"
                    onChange={handleChange}
                    value={compte.type}
                    required
                >
                    <option value="">Sélectionner un type...</option>
                    <option value="COURANT">💳 COURANT</option>
                    <option value="EPARGNE">💰 EPARGNE</option>
                </select>
            </div>

            {/* Submit */}
            <button
                type="submit"
                className="btn-submit"
                disabled={loading}
            >
                {loading ? (
                    <>
                        <i className="bi bi-hourglass-split"></i> Création...
                    </>
                ) : (
                    <>
                        <i className="bi bi-check-circle"></i> Créer un compte
                    </>
                )}
            </button>
        </form>
    );
}

export default CompteForm