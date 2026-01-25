import React from 'react';
import { render, screen } from '@testing-library/react';
import NavigationBar from '../widgets/NavigationBar';

describe('Basic Test', () => {
  it('should render NavigationBar component', () => {
    const mockOnBack = jest.fn();
    render(<NavigationBar onBack={mockOnBack} />);

    const backButton = screen.getByText('返回');
    expect(backButton).toBeInTheDocument();
  });
}); 
