
import React, { ReactNode } from 'react';
import CameraPresets from './CameraPresets';

export function CameraPresetsWrapper(
  props: withAppTypes<{
    viewportId: string;
    location: string;
    isOpen?: boolean;
    onOpen?: () => void;
    onClose?: () => void;
    iconSize?: number;
    disabled?: boolean;
  }>
): ReactNode {
  return <CameraPresets {...props} />;
}
