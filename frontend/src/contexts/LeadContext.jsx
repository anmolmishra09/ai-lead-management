import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const LeadContext = createContext();

export const useLead = () => {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error('useLead must be used within a LeadProvider');
  }
  return context;
};

export const LeadProvider = ({ children }) => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedLead, setSelectedLead] = useState(null);

  // Fetch all leads
  const fetchLeads = async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getLeads(params);
      setLeads(response.data || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch leads');
      console.error('Error fetching leads:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch lead by ID
  const fetchLeadById = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getLeadById(id);
      setSelectedLead(response.data || null);
    } catch (err) {
      setError(err.message || `Failed to fetch lead with ID ${id}`);
      console.error(`Error fetching lead ${id}:`, err);
    } finally {
      setLoading(false);
    }
  };

  // Create a new lead
  const createLead = async (leadData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.createLead(leadData);
      const newLead = response.data;
      setLeads(prev => [...prev, newLead]);
      return newLead;
    } catch (err) {
      setError(err.message || 'Failed to create lead');
      console.error('Error creating lead:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update an existing lead
  const updateLead = async (id, leadData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.updateLead(id, leadData);
      const updatedLead = response.data;
      setLeads(prev =>
        prev.map(lead => lead.id === id ? updatedLead : lead)
      );
      setSelectedLead(updatedLead);
      return updatedLead;
    } catch (err) {
      setError(err.message || `Failed to update lead ${id}`);
      console.error(`Error updating lead ${id}:`, err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete a lead
  const deleteLead = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await api.deleteLead(id);
      setLeads(prev => prev.filter(lead => lead.id !== id));
      if (selectedLead && selectedLead.id === id) {
        setSelectedLead(null);
      }
    } catch (err) {
      setError(err.message || `Failed to delete lead ${id}`);
      console.error(`Error deleting lead ${id}:`, err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Clear selected lead
  const clearSelectedLead = () => {
    setSelectedLead(null);
  };

  // Load initial data
  useEffect(() => {
    fetchLeads();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <LeadContext.Provider
      value={{
        leads,
        loading,
        error,
        selectedLead,
        fetchLeads,
        fetchLeadById,
        createLead,
        updateLead,
        deleteLead,
        clearSelectedLead
      }}
    >
      {children}
    </LeadContext.Provider>
  );
};