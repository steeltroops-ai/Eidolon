import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { QuickActionMenu } from '../QuickActionMenu';

describe('QuickActionMenu', () => {
    it('should not render when closed', () => {
        const onAction = jest.fn();
        const { container } = render(
            <QuickActionMenu isOpen={false} onAction={onAction} />
        );

        expect(container.firstChild).toBeNull();
    });

    it('should render when open', () => {
        const onAction = jest.fn();
        const { container } = render(
            <QuickActionMenu isOpen={true} onAction={onAction} />
        );

        expect(container.firstChild).not.toBeNull();
    });

    it('should call onAction with correct action type', () => {
        const onAction = jest.fn();
        render(
            <QuickActionMenu isOpen={true} onAction={onAction} />
        );

        const buttons = screen.getAllByRole('button');
        fireEvent.click(buttons[0]);

        expect(onAction).toHaveBeenCalledWith('record');
    });
});
