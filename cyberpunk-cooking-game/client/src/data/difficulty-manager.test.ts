
import { DifficultyManager } from './difficulty-manager';

describe('DifficultyManager', () => {
    let director: DifficultyManager;

    beforeEach(() => {
        director = DifficultyManager.getInstance();
        director.reset();
    });

    test('should calculate stress based on health', () => {
        // High health, low stress
        director.updateState(100, 100, false);
        // (1 - 100/100) * 100 = 0
        // Wait, the manager might have a singleton state, so we reset it.
        expect(director.getDifficultyModifiers(1).statMultiplier).toBeCloseTo(1.1); // 1 + 1*0.1

        // Low health, high stress
        director.updateState(20, 100, false);
        // stress = (1 - 0.2) * 100 = 80
        // Still multiplier is 1.1 because 80 is the boundary

        director.updateState(10, 100, false);
        // stress = 90 > 80, should trigger mercy
        const modifiers = director.getDifficultyModifiers(1);
        expect(modifiers.statMultiplier).toBeLessThan(1.1);
    });

    test('should increase difficulty if player wins easily', () => {
        // Record several wins
        for (let i = 0; i < 5; i++) {
            director.recordBattleResult(true, 10, 0);
        }

        const modifiers = director.getDifficultyModifiers(10);
        // Base is 1 + 10*0.1 = 2.0
        // Win rate 100% > 80% => multiplier * 1.2 = 2.4
        expect(modifiers.statMultiplier).toBe(2.4);
    });

    test('should decrease difficulty if player loses', () => {
        // Record several losses
        for (let i = 0; i < 5; i++) {
            director.recordBattleResult(false, 30, 100);
        }

        const modifiers = director.getDifficultyModifiers(10);
        // Base is 2.0
        // Win rate 0% < 40% => multiplier * 0.8 = 1.6
        expect(modifiers.statMultiplier).toBe(1.6);
    });
});
