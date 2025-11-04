"use client"

import React, { useState, useRef, useEffect } from "react"

export default function ModernDatePicker({ value, onChange, name, placeholder = "Sélectionner une date", className = "" }) {
    const [isOpen, setIsOpen] = useState(false)
    const [selectedDate, setSelectedDate] = useState(value || "")
    const [displayMonth, setDisplayMonth] = useState(new Date())
    const pickerRef = useRef(null)
    const inputRef = useRef(null)

    const months = [
        "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
        "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
    ]

    const weekDays = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"]

    useEffect(() => {
        if (value) {
            setSelectedDate(value)
            setDisplayMonth(new Date(value))
        }
    }, [value])

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (pickerRef.current && !pickerRef.current.contains(event.target)) {
                setIsOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    const formatDisplayDate = (dateStr) => {
        if (!dateStr) return ""
        const date = new Date(dateStr + "T00:00:00")
        return date.toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric"
        })
    }

    const getDaysInMonth = (date) => {
        const year = date.getFullYear()
        const month = date.getMonth()
        const firstDay = new Date(year, month, 1)
        const lastDay = new Date(year, month + 1, 0)
        const daysInMonth = lastDay.getDate()
        const startingDayOfWeek = firstDay.getDay()

        const days = []

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null)
        }

        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(day)
        }

        return days
    }

    const handleDateClick = (day) => {
        if (!day) return
        
        const year = displayMonth.getFullYear()
        const month = displayMonth.getMonth()
        const newDate = new Date(year, month, day)
        const dateStr = newDate.toISOString().split('T')[0]
        
        setSelectedDate(dateStr)
        onChange({ target: { name: name, value: dateStr } })
        setIsOpen(false)
    }

    const navigateMonth = (direction) => {
        const newMonth = new Date(displayMonth)
        newMonth.setMonth(newMonth.getMonth() + direction)
        setDisplayMonth(newMonth)
    }

    const navigateYear = (direction) => {
        const newMonth = new Date(displayMonth)
        newMonth.setFullYear(newMonth.getFullYear() + direction)
        setDisplayMonth(newMonth)
    }

    const isToday = (day) => {
        const today = new Date()
        const checkDate = new Date(displayMonth.getFullYear(), displayMonth.getMonth(), day)
        return checkDate.toDateString() === today.toDateString()
    }

    const isSelected = (day) => {
        if (!selectedDate || !day) return false
        const selectedDateObj = new Date(selectedDate + "T00:00:00")
        const checkDate = new Date(displayMonth.getFullYear(), displayMonth.getMonth(), day)
        return selectedDateObj.toDateString() === checkDate.toDateString()
    }

    return (
        <div className={`modern-date-picker ${className}`} ref={pickerRef}>
            <div 
                className="date-input-wrapper"
                onClick={() => setIsOpen(!isOpen)}
                ref={inputRef}
            >
                <i className="bi bi-calendar3"></i>
                <input
                    type="text"
                    value={formatDisplayDate(selectedDate)}
                    placeholder={placeholder}
                    readOnly
                    className="date-display-input"
                />
                <i className={`bi bi-chevron-${isOpen ? 'up' : 'down'} chevron-icon`}></i>
            </div>

            {isOpen && (
                <div className="date-picker-dropdown">
                    <div className="picker-header">
                        <div className="month-year-controls">
                            <button type="button" onClick={() => navigateYear(-1)} className="nav-btn">
                                <i className="bi bi-chevron-double-left"></i>
                            </button>
                            <button type="button" onClick={() => navigateMonth(-1)} className="nav-btn">
                                <i className="bi bi-chevron-left"></i>
                            </button>
                            
                            <div className="month-year-display">
                                <span className="month-name">{months[displayMonth.getMonth()]}</span>
                                <span className="year-name">{displayMonth.getFullYear()}</span>
                            </div>

                            <button type="button" onClick={() => navigateMonth(1)} className="nav-btn">
                                <i className="bi bi-chevron-right"></i>
                            </button>
                            <button type="button" onClick={() => navigateYear(1)} className="nav-btn">
                                <i className="bi bi-chevron-double-right"></i>
                            </button>
                        </div>
                    </div>

                    <div className="calendar-grid">
                        <div className="weekday-header">
                            {weekDays.map((day) => (
                                <div key={day} className="weekday-cell">
                                    {day}
                                </div>
                            ))}
                        </div>

                        <div className="days-grid">
                            {getDaysInMonth(displayMonth).map((day, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    className={`day-cell ${!day ? 'empty' : ''} ${isToday(day) ? 'today' : ''} ${isSelected(day) ? 'selected' : ''}`}
                                    onClick={() => handleDateClick(day)}
                                    disabled={!day}
                                >
                                    {day}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="picker-footer">
                        <button 
                            type="button" 
                            className="today-btn"
                            onClick={() => {
                                const today = new Date().toISOString().split('T')[0]
                                setSelectedDate(today)
                                onChange({ target: { name: name, value: today } })
                                setIsOpen(false)
                            }}
                        >
                            Aujourd'hui
                        </button>
                        <button 
                            type="button" 
                            className="clear-btn"
                            onClick={() => {
                                setSelectedDate("")
                                onChange({ target: { name: name, value: "" } })
                                setIsOpen(false)
                            }}
                        >
                            Effacer
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}