import { readExcel } from './excel.js';

function runAnalysis() {
  const data = readExcel();
  
  if (!data || data.length === 0) {
    console.log('No data found in hr.xlsx or file is empty.');
    return;
  }

  let totalCount = 0;
  let sentCount = 0;
  let pendingCount = 0;

  // Start from 1 because row 0 is headers
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const status = row.F ? row.F.toString().trim().toLowerCase() : '';
    const hrEmail = row.C ? row.C.toString().trim() : '';

    if (!hrEmail) continue; // Skip totally empty/invalid rows

    totalCount++;
    if (status === 'sent' || status === 'done') {
      sentCount++;
    } else {
      pendingCount++;
    }
  }

  console.log('\n====================================');
  console.log('📊 Email Campaign Analysis');
  console.log('====================================');
  console.log(`Total Contacts    : ${totalCount}`);
  console.log(`Total Emails Sent : ${sentCount}`);
  console.log(`Remaining to Send : ${pendingCount}`);
  console.log('====================================\n');
}

runAnalysis();
