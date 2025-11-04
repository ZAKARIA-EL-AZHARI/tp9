"use client"

import CompteList from "./components/CompteList"
import CompteForm from "./components/CompteForm"
import { useState, useCallback } from "react"
import { ToastProvider } from "./components/ToastContext"
import './App.css'

function App() {
    const [refreshTrigger] = useState(0)
    const [newAccount, setNewAccount] = useState(null)
    const [sidebarOpen, setSidebarOpen] = useState(true)

    const handleAccountCreated = useCallback((account) => {
        setNewAccount(account)
    }, [])

    return (
        <ToastProvider>
        <div className="app-container">
            {/* Sidebar */}
            <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <div className="logo-section">
                        <div className="logo-icon">
                            <i className="bi bi-bank2"></i>
                        </div>
                        {sidebarOpen && (
                            <div className="logo-text">
                                <h1>BankHub</h1>
                                <p>Account Manager</p>
                            </div>
                        )}
                    </div>
                    <button className="toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
                        <i className={`bi ${sidebarOpen ? 'bi-chevron-left' : 'bi-chevron-right'}`}></i>
                    </button>
                </div>

                <nav className="sidebar-nav">
                    <button type="button" className="nav-item active">
                        <i className="bi bi-speedometer2"></i>
                        {sidebarOpen && <span>Dashboard</span>}
                    </button>
                    <button type="button" className="nav-item">
                        <i className="bi bi-wallet2"></i>
                        {sidebarOpen && <span>Accounts</span>}
                    </button>
                    <button type="button" className="nav-item">
                        <i className="bi bi-graph-up"></i>
                        {sidebarOpen && <span>Analytics</span>}
                    </button>
                    <button type="button" className="nav-item">
                        <i className="bi bi-gear"></i>
                        {sidebarOpen && <span>Settings</span>}
                    </button>
                </nav>

                <div className="sidebar-footer">
                    {sidebarOpen && (
                        <div className="user-info">
                            <div className="avatar">👤</div>
                            <div>
                                <p className="user-name">User</p>
                                <p className="user-status">Active</p>
                            </div>
                        </div>
                    )}
                </div>
            </aside>

            {/* Main Content Wrapper */}
            <div className="main-wrapper">
                {/* Top Navbar */}
                <header className="top-navbar">
                    <div className="navbar-left">
                        <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
                            <i className="bi bi-list"></i>
                        </button>
                        <h2>Dashboard</h2>
                    </div>
                    <div className="navbar-right">
                        <div className="search-box">
                            <i className="bi bi-search"></i>
                            <input type="text" placeholder="Search..." />
                        </div>
                        <div className="navbar-icons">
                            <button className="icon-btn">
                                <i className="bi bi-bell"></i>
                                <span className="badge">3</span>
                            </button>
                            <button className="icon-btn">
                                <i className="bi bi-envelope"></i>
                            </button>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="page-content">
                    <div className="content-header">
                        <h1>Bank Accounts Management</h1>
                        <p>Manage and monitor all your bank accounts</p>
                    </div>

                    <div className="content-grid">
                        {/* Left Column - Form */}
                        <div className="form-section">
                            <div className="card">
                                <div className="card-header">
                                    <div className="header-icon">
                                        <i className="bi bi-plus-circle"></i>
                                    </div>
                                    <div>
                                        <h3>Create New Account</h3>
                                        <p>Add a new bank account to your portfolio</p>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <CompteForm onAccountCreated={handleAccountCreated} />
                                </div>
                            </div>
                        </div>

                        {/* Right Column - List */}
                        <div className="list-section">
                            <div className="card">
                                <div className="card-header">
                                    <div className="header-icon">
                                        <i className="bi bi-list-check"></i>
                                    </div>
                                    <div>
                                        <h3>Your Accounts</h3>
                                        <p>View and manage all your accounts</p>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <CompteList refreshTrigger={refreshTrigger} newAccount={newAccount} />
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Footer */}
                <footer className="page-footer">
                    <p>&copy; {new Date().getFullYear()} BankHub — Modern Account Management</p>
                </footer>
            </div>
        </div>
        </ToastProvider>
    );
}

export default App