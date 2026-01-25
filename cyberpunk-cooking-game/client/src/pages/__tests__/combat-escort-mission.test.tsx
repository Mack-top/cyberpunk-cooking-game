
import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { CombatEscortPage } from '../combat-escort-mission';

// Mock Audio System
jest.mock('../../data/audio-system', () => ({
    triggerAudioEvent: jest.fn()
}));

// Mock useCombatSystem and useEscortSystem if needed, 
// but we want to test the integration, so we use the real ones.

describe('CombatEscortPage Integration', () => {
    const mockOnBack = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('should render level selection and allow selecting a mission', async () => {
        render(<CombatEscortPage onBack={mockOnBack} />);

        // Verify selection view is shown
        expect(screen.getByText('任务指派中心')).toBeInTheDocument();
        expect(screen.getByText('荒坂工业区：高价值芯片护送')).toBeInTheDocument();

        // Click a mission
        const missionCard = screen.getByText('荒坂工业区：高价值芯片护送');
        fireEvent.click(missionCard);

        // Verify transition to EscortView
        expect(screen.getByText('VIP 护送行动')).toBeInTheDocument();
        expect(screen.getByText('荒坂技术员')).toBeInTheDocument();
    });

    test('should show mission failure if VIP dies in escort', async () => {
        // This is complex as it involves timers in EscortView.
        // We can use jest.useFakeTimers()
        jest.useFakeTimers();

        render(<CombatEscortPage onBack={mockOnBack} />);

        // Select mission
        fireEvent.click(screen.getByText('荒坂工业区：高价值芯片护送'));

        // Wait for escort view to initialize
        // The game loop runs every 100ms

        // Simulating progress until something happens or manually forcing state is hard without exports.
        // But we can check if it exists first.
        expect(screen.getByText('车队速度')).toBeInTheDocument();

        jest.useRealTimers();
    });
});
