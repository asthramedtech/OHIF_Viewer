
import React, { useState } from 'react';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  Button,
  Icons,
  cn,
  useIconPresentation,
} from '@ohif/ui-next';
import { useSystem } from '@ohif/core';

type CameraPreset =
  | 'anterior'
  | 'posterior'
  | 'left'
  | 'right'
  | 'superior'
  | 'inferior';

const cameraPresetOptions: { label: string; value: CameraPreset }[] = [
  { label: 'Anterior', value: 'anterior' },
  { label: 'Posterior', value: 'posterior' },
  { label: 'Left', value: 'left' },
  { label: 'Right', value: 'right' },
  { label: 'Superior', value: 'superior' },
  { label: 'Inferior', value: 'inferior' },
];

function CameraPresets({
  viewportId,
  location,
  isOpen = false,
  onOpen,
  onClose,
  disabled,
  ...props
}: withAppTypes<{
  viewportId: string;
  location?: string;
  isOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  disabled?: boolean;
}>) {
  const { commandsManager, servicesManager } = useSystem();
  const { toolbarService } = servicesManager.services;
  const [selectedPreset, setSelectedPreset] = useState<CameraPreset>('anterior');
  const { IconContainer, className: iconClassName, containerProps } = useIconPresentation();

  const { align, side } = toolbarService.getAlignAndSide(Number(location));

  const handlePresetChange = (preset: CameraPreset) => {
    commandsManager.runCommand('setCameraPreset', {
      viewportId,
      preset,
    });

    setSelectedPreset(preset);
    onClose?.();
  };

  const handleOpenChange = (open: boolean) => {
    if (open) {
      onOpen?.();
    } else {
      onClose?.();
    }
  };

  const icon = <Icons.Tool3DRotate className={iconClassName} />;
  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild className="flex items-center justify-center">
        <div>
          {IconContainer ? (
            <IconContainer
              disabled={disabled}
              icon="OrientationSwitch"
              {...props}
              {...containerProps}
            >
              {icon}
            </IconContainer>
          ) : (
            <Button variant="ghost" size="icon" disabled={disabled}>
              {icon}
            </Button>
          )}
        </div>
      </PopoverTrigger>

      <PopoverContent
        className="w-[150px] flex-shrink-0 flex-col items-start rounded p-1"
        align={align}
        side={side}
      >
        <div className="px-2 py-1 text-xs font-semibold text-muted-foreground">
          Camera Presets
        </div>

        {cameraPresetOptions.map(option => (
          <Button
            key={option.value}
            variant="ghost"
            className={cn(
              'flex h-7 w-full items-center justify-start px-1 py-0'
            )}
            onClick={() => handlePresetChange(option.value)}
          >
            <div className="mr-1 flex w-6 items-center justify-start">
              {selectedPreset === option.value ? (
                <Icons.Checked className="h-6 w-6 text-primary" />
              ) : null}
            </div>
            <div className="flex-1 text-left">{option.label}</div>
          </Button>
        ))}
      </PopoverContent>
    </Popover>
  );
}

export default CameraPresets;
