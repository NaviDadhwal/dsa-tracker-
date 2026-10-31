import React, { useState } from 'react';
import { Star } from 'lucide-react';

export const ConfidenceStars = ({
  value = 3,
  onChange = null,
  size = 16,
  readOnly = false,
  className = ''
}) => {
  const [hoverValue, setHoverValue] = useState(0);

  return (
    <div className={`inline-flex items-center gap-1 ${className}`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = hoverValue ? star <= hoverValue : star <= value;
        return (
          <button
            key={star}
            type="button"
            disabled={readOnly}
            onClick={() => onChange && onChange(star)}
            onMouseEnter={() => !readOnly && setHoverValue(star)}
            onMouseLeave={() => !readOnly && setHoverValue(0)}
            className={`p-0.5 transition-colors duration-100 ${
              readOnly ? 'cursor-default' : 'cursor-pointer hover:scale-110'
            }`}
          >
            <Star
              size={size}
              className={`transition-colors duration-100 ${
                isFilled
                  ? 'fill-[#EAB308] text-[#EAB308] drop-shadow-[0_0_6px_rgba(234,179,8,0.4)]'
                  : 'text-border-strong hover:text-text-muted fill-transparent'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};
