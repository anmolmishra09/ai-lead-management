const { sheets } = require('./googleService');
require('dotenv').config();

// Google Sheet ID from environment variables
const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;
const SHEET_NAME = 'Leads'; // You can change this or make it configurable

/**
 * Get all leads from the Google Sheet
 * @returns {Promise<Array>} - Array of lead objects
 */
async function getLeads() {
  try {
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A:E`, // Adjust columns as needed
    });
    const rows = res.data.values;
    if (!rows || rows.length === 0) {
      return [];
    }
    // Assuming first row is headers
    const headers = rows[0];
    const leads = rows.slice(1).map(row => {
      const lead = {};
      headers.forEach((header, index) => {
        lead[header] = row[index];
      });
      return lead;
    });
    return leads;
  } catch (error) {
    console.error('Error fetching leads from Google Sheets:', error);
    throw error;
  }
}

/**
 * Add a new lead to the Google Sheet
 * @param {Object} lead - The lead object to add
 * @returns {Promise<Object>} - The added lead with ID (row number)
 */
async function addLead(lead) {
  try {
    // First, get the current headers to know the order
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A1:E1`,
    });
    const headers = res.data.values ? res.data.values[0] : [];
    if (headers.length === 0) {
      // If no headers, define default headers
      const defaultHeaders = ['id', 'name', 'email', 'phone', 'company', 'source', 'status', 'score', 'category', 'createdAt'];
      // Write headers
      await sheets.spreadsheets.values.update({
        spreadsheetId: SPREADSHEET_ID,
        range: `${SHEET_NAME}!A1:J1`,
        valueInputOption: 'RAW',
        resource: { values: [defaultHeaders] },
      });
      // Now get the headers again
      const res2 = await sheets.spreadsheets.values.get({
        spreadsheetId: SPREADSHEET_ID,
        range: `${SHEET_NAME}!A1:J1`,
      });
      headers = res2.data.values[0];
    }

    // Prepare the row data in the same order as headers
    const rowData = headers.map(header => lead[header] || '');

    // Append the new row
    const resAppend = await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A:E`, // We'll append to the next available row
      valueInputOption: 'USER_ENTERED',
      insertDataOption: 'INSERT_ROWS',
      resource: { values: [rowData] },
    });

    // The updated range will tell us the row number
    const updatedRange = resAppend.data.updates.updatedRange; // e.g., 'Leads!A5:E5'
    const rowNumber = parseInt(updatedRange.match(/!(\d+):/)[1], 10);

    return { ...lead, id: rowNumber };
  } catch (error) {
    console.error('Error adding lead to Google Sheets:', error);
    throw error;
  }
}

/**
 * Update a lead in the Google Sheet by row number (ID)
 * @param {number} rowNumber - The row number (starting from 1, where 1 is header)
 * @param {Object} lead - The lead object with updated fields
 * @returns {Promise<Object>} - The updated lead
 */
async function updateLead(rowNumber, lead) {
  try {
    // Get the current headers
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A1:E1`,
    });
    const headers = res.data.values ? res.data.values[0] : [];

    // Prepare the row data
    const rowData = headers.map(header => lead[header] || '');

    // Update the row
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A${rowNumber}:E${rowNumber}`,
      valueInputOption: 'USER_ENTERED',
      resource: { values: [rowData] },
    });

    return { id: rowNumber, ...lead };
  } catch (error) {
    console.error(`Error updating lead at row ${rowNumber}:`, error);
    throw error;
  }
}

/**
 * Delete a lead by setting its status to 'Deleted' or actually removing the row?
 * For simplicity, we'll mark it as deleted by updating a status column.
 * @param {number} rowNumber - The row number to delete
 * @returns {Promise<Object>} - The updated lead with status 'Deleted'
 */
async function deleteLead(rowNumber) {
  try {
    // We'll update the status column to 'Deleted'
    // First, get the current headers to find the status column index
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A1:E1`,
    });
    const headers = res.data.values ? res.data.values[0] : [];
    const statusColIndex = headers.indexOf('status');
    if (statusColIndex === -1) {
      throw new Error('Status column not found in sheet');
    }

    // Prepare a row with only the status updated (we need to update the whole row? We'll get the row first)
    // For simplicity, we'll just update the status cell. But the update above updates a range.
    // Let's get the current row, update the status, and then update the row.
    const rowRes = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A${rowNumber}:E${rowNumber}`,
    });
    const rowData = rowRes.data.values ? rowRes.data.values[0] : [];
    if (!rowData || rowData.length === 0) {
      throw new Error(`Row ${rowNumber} not found`);
    }

    // Update the status column
    rowData[statusColIndex] = 'Deleted';

    // Update the row
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A${rowNumber}:E${rowNumber}`,
      valueInputOption: 'USER_ENTERED',
      resource: { values: [rowData] },
    });

    // Convert row back to object
    const lead = {};
    headers.forEach((header, index) => {
      lead[header] = rowData[index];
    });
    return { id: rowNumber, ...lead };
  } catch (error) {
    console.error(`Error deleting lead at row ${rowNumber}:`, error);
    throw error;
  }
}

module.exports = {
  getLeads,
  addLead,
  updateLead,
  deleteLead
};