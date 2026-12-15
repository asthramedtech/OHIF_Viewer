
import React, { useState, useEffect } from 'react';
import { Button, Icons, useIconPresentation } from '@ohif/ui-next';
import { useSystem } from '@ohif/core';

function RectangleZoom({
  viewportId,
  disabled,
}: withAppTypes<{
  viewportId: string;
  location?: string;
  disabled?: boolean;
}>) {
  const { commandsManager } = useSystem();
  const [isActive, setIsActive] = useState(false);
 const { IconContainer, className: iconClassName, containerProps } = useIconPresentation();



  // Exit Rectangle Zoom when Escape is pressed
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isActive) {
        commandsManager.runCommand('toggleRectangleZoom', {
          viewportId,
          enabled: false,
        });

        setIsActive(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isActive, viewportId, commandsManager]);

  // Update toolbar state when Rectangle Zoom deactivates
  useEffect(() => {
    const handleDeactivated = (event: Event) => {
      const customEvent = event as CustomEvent<{
        viewportId: string;
      }>;

      if (customEvent.detail?.viewportId === viewportId) {
        setIsActive(false);
      }
    };

    window.addEventListener(
      'rectangleZoomDeactivated',
      handleDeactivated
    );

    return () => {
      window.removeEventListener(
        'rectangleZoomDeactivated',
        handleDeactivated
      );
    };
  }, [viewportId]);

  const handleRectangleZoom = () => {
    const nextState = !isActive;

    commandsManager.runCommand('toggleRectangleZoom', {
      viewportId,
      enabled: nextState,
    });

    setIsActive(nextState);
  };

const rectangleZoomIcon = (
  <svg
    viewBox="0 0 24 24"
    className={iconClassName}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 8V4a1 1 0 0 1 1-1h4" />
    <path d="M16 3h4a1 1 0 0 1 1 1v4" />
    <path d="M21 16v4a1 1 0 0 1-1 1h-4" />
    <path d="M8 21H4a1 1 0 0 1-1-1v-4" />
    <circle cx="10.5" cy="10.5" r="4" />
    <path d="m13.5 13.5 4 4" />
  </svg>
);

const resetZoomIcon = <Icons.Undo className={iconClassName} />;




return (
  <div className="flex items-center gap-1">
    <Button
      variant="ghost"
      size="icon"
      className="text-foreground hover:text-foreground"
      disabled={disabled}
      onClick={handleRectangleZoom}
      title="Rectangle Zoom"
    >
      {rectangleZoomIcon}
    </Button>

    <Button
      variant="ghost"
      size="icon"
      className="text-foreground hover:text-foreground"
      disabled={disabled}
      onClick={() =>
        commandsManager.runCommand('resetRectangleZoom', {
          viewportId,
        })
      }
      title="Reset Zoom"
    >
      {resetZoomIcon}
    </Button>
  </div>
);

}

export default RectangleZoom;
