import { NextRequest, NextResponse } from 'next/server';
import { SAMPLE_LEGAL_GUIDES } from '@/lib/constants';
import { LegalGuide } from '@/lib/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const state = searchParams.get('state');
    const language = searchParams.get('language') as 'en' | 'es' || 'en';

    if (!state) {
      return NextResponse.json(
        { error: 'State parameter is required' },
        { status: 400 }
      );
    }

    const guideKey = `${state.toLowerCase()}-${language}`;
    const guide = SAMPLE_LEGAL_GUIDES[guideKey];

    if (!guide) {
      // Fallback to California guide if state-specific guide not found
      const fallbackKey = `california-${language}`;
      const fallbackGuide = SAMPLE_LEGAL_GUIDES[fallbackKey];
      
      if (fallbackGuide) {
        // Create a customized guide for the requested state
        const customGuide: LegalGuide = {
          ...fallbackGuide,
          guideId: `${state.toLowerCase()}-${language}`,
          state: state,
          content: fallbackGuide.content.replace(/California/g, state)
        };
        
        return NextResponse.json({ guide: customGuide });
      }
    }

    return NextResponse.json({ guide });
  } catch (error) {
    console.error('Error fetching legal guide:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { state, language, content, script, doNotSay } = body;

    if (!state || !language || !content || !script) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // In a real app, this would save to a database
    const newGuide: LegalGuide = {
      guideId: `${state.toLowerCase()}-${language}`,
      state,
      language,
      content,
      script,
      doNotSay: doNotSay || [],
      lastUpdated: new Date().toISOString()
    };

    // For demo purposes, we'll just return the created guide
    return NextResponse.json({ guide: newGuide }, { status: 201 });
  } catch (error) {
    console.error('Error creating legal guide:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
