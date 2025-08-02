import { supabase, Inquiry } from '../lib/supabase';

export class InquiryService {
  // Submit property inquiry
  static async submitInquiry(propertyId: string, message: string, contactMethod: 'email' | 'phone' | 'both') {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('inquiries')
        .insert([
          {
            user_id: user.id,
            property_id: propertyId,
            message,
            contact_method: contactMethod,
            status: 'pending',
            created_at: new Date().toISOString(),
          }
        ]);

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error submitting inquiry:', error);
      throw error;
    }
  }

  // Get user's inquiries
  static async getUserInquiries() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) return [];

      const { data, error } = await supabase
        .from('inquiries')
        .select(`
          *,
          properties (*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error getting user inquiries:', error);
      return [];
    }
  }

  // Update inquiry status
  static async updateInquiryStatus(inquiryId: string, status: 'pending' | 'responded' | 'closed') {
    try {
      const { data, error } = await supabase
        .from('inquiries')
        .update({ status })
        .eq('id', inquiryId);

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating inquiry status:', error);
      throw error;
    }
  }
}