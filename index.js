import { readExcel, writeExcel } from './excel.js';
import { sendEmail } from './mailer.js';
import { config } from './config.js';

// Helper for delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Simple email validation regex
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

async function main() {
  console.log('Starting job application email automation...');
  
  const data = readExcel();
  if (!data || data.length === 0) {
    console.log('No data found in hr.xlsx or file is empty.');
    return;
  }

  let sentCount = 0;
  let errorCount = 0;
  let updated = false;

  // Assuming row 0 is headers (A="Serial Number", B="HR Name", C="HR Email", D="HR Designation", E="Company Name", F="Status")
  for (let i = 1; i < data.length; i++) {
    if (sentCount >= config.maxEmailsPerRun) {
      console.log(`Reached maximum limit of ${config.maxEmailsPerRun} emails per run.`);
      break;
    }

    const row = data[i];
    
    const hrName = row.B ? row.B.toString().trim() : '';
    const hrEmail = row.C ? row.C.toString().trim() : '';
    const companyName = row.E ? row.E.toString().trim() : '';
    const status = row.F ? row.F.toString().trim().toLowerCase() : '';

    if (status === 'sent' || status === 'done') {
      continue;
    }

    if (!hrEmail || !isValidEmail(hrEmail)) {
      console.log(`Skipping row ${i + 1}: Invalid or missing email address (${hrEmail}).`);
      continue;
    }

    console.log(`Sending to ${hrName || 'HR'} at ${companyName || 'the company'} (${hrEmail})...`);

    try {
      await sendEmail(hrName || 'HR', hrEmail, companyName || 'your company');
      console.log('Success!');
      row.F = 'sent'; // Update status to sent
      updated = true;
      sentCount++;

      // Delay between 2-5 seconds if not the last email
      if (sentCount < config.maxEmailsPerRun && i < data.length - 1) {
         const delayMs = Math.floor(Math.random() * 3000) + 2000;
         console.log(`Waiting for ${delayMs}ms before next email...`);
         await delay(delayMs);
      }
      
    } catch (error) {
      console.log(`Failed to send email to ${hrEmail}. Error: ${error.message}`);
      errorCount++;
    }
  }

  if (updated) {
    console.log('Saving updated status to Excel...');
    writeExcel(data);
  }

  console.log(`Run complete. Sent: ${sentCount}, Failed: ${errorCount}`);
}

main().catch(console.error);
