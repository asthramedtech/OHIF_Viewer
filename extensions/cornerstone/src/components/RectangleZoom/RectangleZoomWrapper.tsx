import React, { ReactNode } from 'react';
import RectangleZoom from './RectangleZoom';

export function RectangleZoomWrapper(
  props: withAppTypes<{
    viewportId: string;
    location: string;
    disabled?: boolean;
  }>
): ReactNode {
  return <RectangleZoom {...props} />;
}
