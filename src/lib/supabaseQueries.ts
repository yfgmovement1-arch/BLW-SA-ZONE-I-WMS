import { supabase } from './supabase';
import { Church, Pastor, FinanceEntry, ReportSubmission, SoulWinningRecord, ActivityLog } from '../types';

// Church queries
export async function fetchChurches(): Promise<Church[]> {
  const { data, error } = await supabase
    .from('churches')
    .select('*');
  if (error) throw error;
  return data || [];
}

export async function addChurch(church: Omit<Church, 'id'>): Promise<Church> {
  const { data, error } = await supabase
    .from('churches')
    .insert([church])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateChurch(id: string, church: Partial<Church>): Promise<Church> {
  const { data, error } = await supabase
    .from('churches')
    .update(church)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteChurch(id: string): Promise<void> {
  const { error } = await supabase.from('churches').delete().eq('id', id);
  if (error) throw error;
}

// Pastor queries
export async function fetchPastors(): Promise<Pastor[]> {
  const { data, error } = await supabase
    .from('pastors')
    .select('*');
  if (error) throw error;
  return data?.map(p => ({
    ...p,
    churchId: p.church_id,
  })) || [];
}

export async function addPastor(pastor: Omit<Pastor, 'id'>): Promise<Pastor> {
  const { data, error } = await supabase
    .from('pastors')
    .insert([{
      name: pastor.name,
      title: pastor.title,
      contact: pastor.contact,
      church_id: pastor.churchId,
      status: pastor.status,
    }])
    .select()
    .single();
  if (error) throw error;
  return {
    ...data,
    churchId: data.church_id,
  };
}

export async function updatePastor(id: string, pastor: Partial<Pastor>): Promise<Pastor> {
  const updateData: any = { ...pastor };
  if (pastor.churchId !== undefined) {
    updateData.church_id = pastor.churchId;
    delete updateData.churchId;
  }
  const { data, error } = await supabase
    .from('pastors')
    .update(updateData)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return {
    ...data,
    churchId: data.church_id,
  };
}

export async function deletePastor(id: string): Promise<void> {
  const { error } = await supabase.from('pastors').delete().eq('id', id);
  if (error) throw error;
}

// Finance queries
export async function fetchFinances(): Promise<FinanceEntry[]> {
  const { data, error } = await supabase
    .from('finances')
    .select('*')
    .order('date', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function addFinance(finance: Omit<FinanceEntry, 'id'>): Promise<FinanceEntry> {
  const { data, error } = await supabase
    .from('finances')
    .insert([finance])
    .select()
    .single();
  if (error) throw error;
  return data;
}

// Report submission queries
export async function fetchSubmissions(): Promise<ReportSubmission[]> {
  const { data, error } = await supabase
    .from('report_submissions')
    .select('*')
    .order('submission_date', { ascending: false });
  if (error) throw error;
  return data?.map(s => ({
    ...s,
    submissionDate: s.submission_date,
    reportType: s.report_type,
    newSouls: s.new_souls,
    firstTimers: s.first_timers,
  })) || [];
}

export async function addSubmission(submission: Omit<ReportSubmission, 'id'>): Promise<ReportSubmission> {
  const { data, error } = await supabase
    .from('report_submissions')
    .insert([{
      report_type: submission.reportType,
      submission_date: submission.submissionDate,
      period: submission.period,
      attendance: submission.attendance,
      new_souls: submission.newSouls,
      first_timers: submission.firstTimers,
      testimonies: submission.testimonies,
      status: submission.status,
    }])
    .select()
    .single();
  if (error) throw error;
  return {
    ...data,
    reportType: data.report_type,
    submissionDate: data.submission_date,
    newSouls: data.new_souls,
    firstTimers: data.first_timers,
  };
}

// Soul winning queries
export async function fetchSoulWinning(): Promise<SoulWinningRecord[]> {
  const { data, error } = await supabase
    .from('soul_winning_records')
    .select('*')
    .order('date', { ascending: false });
  if (error) throw error;
  return data?.map(s => ({
    ...s,
    churchName: s.church_name,
    soulsWon: s.souls_won,
    outreachType: s.outreach_type,
  })) || [];
}

export async function addSoulWinning(record: Omit<SoulWinningRecord, 'id'>): Promise<SoulWinningRecord> {
  const { data, error } = await supabase
    .from('soul_winning_records')
    .insert([{
      church_name: record.churchName,
      souls_won: record.soulsWon,
      outreach_type: record.outreachType,
      date: record.date,
      status: record.status,
    }])
    .select()
    .single();
  if (error) throw error;
  return {
    ...data,
    churchName: data.church_name,
    soulsWon: data.souls_won,
    outreachType: data.outreach_type,
  };
}

// Activity log queries
export async function fetchActivityLogs(): Promise<ActivityLog[]> {
  const { data, error } = await supabase
    .from('activity_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5);
  if (error) throw error;
  return data || [];
}

export async function addActivityLog(log: Omit<ActivityLog, 'id'>): Promise<ActivityLog> {
  const { data, error } = await supabase
    .from('activity_logs')
    .insert([log])
    .select()
    .single();
  if (error) throw error;
  return data;
}
