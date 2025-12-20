// @ts-expect-error: React import required for JSX in test environment
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CropCard } from '../CropCard';

const sampleCrop = {
    name: 'Wheat',
    state: 'Punjab',
    yield: 3200,
    change: 4.2,
    season: 'Rabi',
    area: 1.2,
    price: 2100,
    productionCost: 500,
    marketDemand: 'High' as const,
    weatherRisk: 'Low' as const,
    soilType: 'Loam',
    irrigationType: 'Irrigation',
};

describe('CropCard', () => {
    it('renders crop name, state and yield', () => {
        render(<CropCard crop={sampleCrop} />);
        expect(screen.getByText(/Wheat/i)).toBeInTheDocument();
        expect(screen.getByText(/Punjab/i)).toBeInTheDocument();
        // Component formats numbers with thousand separators and newline before unit
        expect(screen.getByText(/3,?200\s*kg\/ha/i)).toBeInTheDocument();
    });

    it('shows positive change with + sign', () => {
        render(<CropCard crop={sampleCrop} />);
        expect(screen.getByText(/\+4.2%/)).toBeInTheDocument();
    });
});
