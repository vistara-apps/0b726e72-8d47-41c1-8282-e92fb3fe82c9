import { NextRequest, NextResponse } from 'next/server';
import { ShareableCard } from '@/lib/types';
import { generateCardId } from '@/lib/utils';

// In-memory storage for demo purposes
// In a real app, this would be stored in a database
const cards: Map<string, ShareableCard> = new Map();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { state, language, keyRights, emergencyScript } = body;

    if (!state || !language || !keyRights || !emergencyScript) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const card: ShareableCard = {
      id: generateCardId(),
      state,
      language,
      keyRights,
      emergencyScript,
      generatedAt: new Date().toISOString()
    };

    // Store the card
    cards.set(card.id, card);

    return NextResponse.json({ card }, { status: 201 });
  } catch (error) {
    console.error('Error creating card:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const cardId = searchParams.get('id');

    if (!cardId) {
      // Return all cards
      const allCards = Array.from(cards.values());
      return NextResponse.json({ cards: allCards });
    }

    const card = cards.get(cardId);
    if (!card) {
      return NextResponse.json(
        { error: 'Card not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ card });
  } catch (error) {
    console.error('Error fetching card:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, keyRights, emergencyScript } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Card ID is required' },
        { status: 400 }
      );
    }

    const existingCard = cards.get(id);
    if (!existingCard) {
      return NextResponse.json(
        { error: 'Card not found' },
        { status: 404 }
      );
    }

    const updatedCard: ShareableCard = {
      ...existingCard,
      keyRights: keyRights || existingCard.keyRights,
      emergencyScript: emergencyScript || existingCard.emergencyScript,
      generatedAt: new Date().toISOString()
    };

    cards.set(id, updatedCard);

    return NextResponse.json({ card: updatedCard });
  } catch (error) {
    console.error('Error updating card:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const cardId = searchParams.get('id');

    if (!cardId) {
      return NextResponse.json(
        { error: 'Card ID is required' },
        { status: 400 }
      );
    }

    const deleted = cards.delete(cardId);
    if (!deleted) {
      return NextResponse.json(
        { error: 'Card not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'Card deleted successfully' });
  } catch (error) {
    console.error('Error deleting card:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
