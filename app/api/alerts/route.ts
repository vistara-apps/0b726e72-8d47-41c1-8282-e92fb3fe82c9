import { NextRequest, NextResponse } from 'next/server';
import { EmergencyContact } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      userId, 
      location, 
      message, 
      contacts, 
      timestamp 
    } = body;

    if (!userId || !location || !message || !contacts) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // In a real app, this would:
    // 1. Send SMS messages via Twilio or similar service
    // 2. Send push notifications
    // 3. Log the alert in a database
    // 4. Potentially contact emergency services if configured

    const alertData = {
      alertId: `alert_${Date.now()}`,
      userId,
      location,
      message,
      timestamp: timestamp || new Date().toISOString(),
      contactsNotified: contacts.length,
      status: 'sent'
    };

    // Simulate sending alerts to contacts
    const notificationResults = await Promise.allSettled(
      contacts.map(async (contact: EmergencyContact) => {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // In a real app, this would be actual SMS/notification sending
        console.log(`Sending alert to ${contact.name} (${contact.phone}): ${message}`);
        
        return {
          contactId: contact.id,
          name: contact.name,
          phone: contact.phone,
          status: 'delivered',
          sentAt: new Date().toISOString()
        };
      })
    );

    const successfulNotifications = notificationResults
      .filter(result => result.status === 'fulfilled')
      .map(result => (result as PromiseFulfilledResult<any>).value);

    const failedNotifications = notificationResults
      .filter(result => result.status === 'rejected')
      .map(result => (result as PromiseRejectedResult).reason);

    return NextResponse.json({
      alert: alertData,
      notifications: {
        successful: successfulNotifications,
        failed: failedNotifications,
        total: contacts.length,
        successCount: successfulNotifications.length
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Error sending alert:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    // In a real app, this would fetch alert history from database
    // For demo purposes, return empty array
    const alertHistory: any[] = [];

    return NextResponse.json({ alerts: alertHistory });
  } catch (error) {
    console.error('Error fetching alerts:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
