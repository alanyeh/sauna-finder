import { useRef } from 'react';

// Touch and pen keep native scrolling; only deliberate horizontal mouse drags are captured.
export function useDragScroll() {
  const gesture = useRef(null);
  const suppressClick = useRef(false);

  const finish = (event) => {
    const current = gesture.current;
    if (!current || current.id !== event.pointerId) return;
    gesture.current = null;
    delete event.currentTarget.dataset.dragging;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return {
    onPointerDown(event) {
      suppressClick.current = false;
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      gesture.current = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        left: event.currentTarget.scrollLeft,
        dragging: false,
      };
    },
    onPointerMove(event) {
      const current = gesture.current;
      if (!current || current.id !== event.pointerId) return;
      if ((event.buttons & 1) === 0) {
        finish(event);
        return;
      }
      const delta = event.clientX - current.x;
      const verticalDelta = event.clientY - current.y;
      if (!current.dragging) {
        // Yield vertical/diagonal gestures instead of locking the pointer to a row.
        if (Math.abs(verticalDelta) >= 6 && Math.abs(verticalDelta) >= Math.abs(delta)) {
          finish(event);
          return;
        }
        if (Math.abs(delta) < 8 || Math.abs(delta) < Math.abs(verticalDelta) * 1.5) return;
      }
      if (!current.dragging) {
        current.dragging = true;
        suppressClick.current = true;
        event.currentTarget.dataset.dragging = 'true';
        event.currentTarget.setPointerCapture(event.pointerId);
      }
      event.preventDefault();
      event.currentTarget.scrollLeft = current.left - delta;
    },
    onPointerUp: finish,
    onPointerCancel: finish,
    onLostPointerCapture: finish,
    onPointerLeave(event) {
      if (!gesture.current?.dragging) finish(event);
    },
    onDragStart(event) {
      event.preventDefault();
    },
    onClickCapture(event) {
      if (suppressClick.current && event.detail !== 0) {
        event.preventDefault();
        event.stopPropagation();
        suppressClick.current = false;
      }
    },
  };
}
