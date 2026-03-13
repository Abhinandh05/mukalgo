import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';

interface ScreenSlideProps {
  readonly imageSrc: string;
  readonly title: string;
  readonly description: string;
  readonly width: number;
  readonly height: number;
}

export const ScreenSlide: React.FC<ScreenSlideProps> = ({
  imageSrc,
  title,
  description,
  width,
  height,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Zoom animation
  const scale = spring({
    frame,
    fps,
    config: {
      damping: 12,
      stiffness: 80,
    },
  });

  const zoomScale = interpolate(scale, [0, 1], [1.05, 1]);

  // Fade in animation
  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Text slide up animation
  const textOffset = interpolate(frame, [10, 30], [20, 0], {
    extrapolateRight: 'clamp',
  });

  const textOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f1419',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Screen Image */}
      <div
        style={{
          opacity,
          transform: `scale(${zoomScale})`,
          overflow: 'hidden',
          borderRadius: 12,
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
        }}
      >
        <Img
          src={imageSrc}
          style={{
            width: width * 0.7,
            height: height * 0.7,
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Title Overlay */}
      <div
        style={{
          position: 'absolute',
          bottom: 80,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: textOpacity,
          transform: `translateY(${textOffset}px)`,
        }}
      >
        <h2
          style={{
            color: '#ffffff',
            fontSize: 36,
            fontWeight: 'bold',
            fontFamily: 'Inter, sans-serif',
            marginBottom: 8,
          }}
        >
          {title}
        </h2>
        <p
          style={{
            color: '#94a3b8',
            fontSize: 18,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {description}
        </p>
      </div>
    </AbsoluteFill>
  );
};

export default ScreenSlide;
