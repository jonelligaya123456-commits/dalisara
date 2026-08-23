"use client";

import { useEffect, useRef } from "react";
import styles from "./HomeExperience.module.css";

type RendererState = "initializing" | "ready" | "failed";

type HomeWebGLEnhancementProps = {
  progress: number;
  approachSrc: string;
  horizonSrc: string;
  forceFailure: boolean;
  onStateChange: (state: RendererState, initializationMs?: number) => void;
};

const vertexSource = `#version 300 es
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const fragmentSource = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;
uniform sampler2D u_approach;
uniform sampler2D u_horizon;
uniform float u_progress;
uniform float u_aspect;
uniform float u_approach_aspect;
uniform float u_horizon_aspect;

vec2 coverUv(vec2 uv, float imageAspect) {
  if (u_aspect > imageAspect) {
    uv.y = (uv.y - 0.5) * imageAspect / u_aspect + 0.5;
  } else {
    uv.x = (uv.x - 0.5) * u_aspect / imageAspect + 0.5;
  }
  return clamp(uv, vec2(0.002), vec2(0.998));
}

float luminance(vec3 color) {
  return dot(color, vec3(0.2126, 0.7152, 0.0722));
}

void main() {
  float opening = smoothstep(0.16, 0.86, u_progress);
  float middle = sin(opening * 3.14159265);
  vec2 uv = v_uv;

  vec2 approachUv = uv;
  approachUv.x += (uv.y - 0.5) * 0.048 * middle;
  vec3 approachSeed = texture(u_approach, coverUv(approachUv, u_approach_aspect)).rgb;
  float shadeDepth = luminance(approachSeed) - 0.46;
  approachUv += vec2(shadeDepth * 0.024, -shadeDepth * 0.012) * middle;
  vec3 approach = texture(u_approach, coverUv(approachUv, u_approach_aspect)).rgb;

  vec2 horizonUv = (uv - 0.5) * (1.08 - opening * 0.08) + 0.5;
  horizonUv.x += (0.5 - uv.x) * 0.035 * middle;
  horizonUv.y += (0.5 - uv.y) * 0.018 * middle;
  vec3 horizon = texture(u_horizon, coverUv(horizonUv, u_horizon_aspect)).rgb;

  vec2 centre = vec2(0.56, 0.52);
  vec2 halfSize = mix(vec2(0.13, 0.22), vec2(0.62, 0.58), opening);
  vec2 scaled = vec2((uv.x - centre.x) * u_aspect, uv.y - centre.y);
  vec2 scaledHalf = vec2(halfSize.x * u_aspect, halfSize.y);
  vec2 distanceToBox = abs(scaled) - scaledHalf;
  float signedBox = max(distanceToBox.x, distanceToBox.y);
  float aperture = 1.0 - smoothstep(-0.018, 0.018, signedBox);
  float jamb = 1.0 - smoothstep(0.006, 0.028, abs(signedBox));

  float verticalRelease = smoothstep(0.74, 0.30, uv.y) * middle;
  float depthMix = clamp(aperture * (0.84 + verticalRelease * 0.16), 0.0, 1.0);
  vec3 color = mix(approach * vec3(0.82, 0.86, 0.80), horizon, depthMix);
  color *= 1.0 - jamb * middle * 0.48;

  float waterDatum = smoothstep(0.006, 0.0, abs(uv.y - mix(0.63, 0.5, opening)));
  color = mix(color, vec3(0.80, 0.88, 0.87), waterDatum * middle * 0.32);
  float softLight = smoothstep(0.2, 0.9, opening) * smoothstep(0.15, 0.8, uv.x);
  color += vec3(0.035, 0.045, 0.042) * softLight;

  outColor = vec4(color, 1.0);
}`;

function compileShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Unable to allocate WebGL shader.");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) ?? "Unknown shader compilation failure.";
    gl.deleteShader(shader);
    throw new Error(message);
  }
  return shader;
}

function createProgram(gl: WebGL2RenderingContext) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (!program) throw new Error("Unable to allocate WebGL program.");
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program) ?? "Unknown WebGL link failure.";
    gl.deleteProgram(program);
    throw new Error(message);
  }
  return program;
}

function optimizedSource(source: string) {
  const width = window.innerWidth <= 720 ? 1080 : 1920;
  return `/_next/image?url=${encodeURIComponent(source)}&w=${width}&q=75`;
}

function loadImage(source: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new window.Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Unable to load renderer texture: ${source}`));
    image.src = optimizedSource(source);
  });
}

function createTexture(gl: WebGL2RenderingContext, image: HTMLImageElement, unit: number) {
  const texture = gl.createTexture();
  if (!texture) throw new Error("Unable to allocate renderer texture.");
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  return texture;
}

export default function HomeWebGLEnhancement({
  progress,
  approachSrc,
  horizonSrc,
  forceFailure,
  onStateChange,
}: HomeWebGLEnhancementProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderRef = useRef<((nextProgress: number) => void) | null>(null);
  const progressRef = useRef(progress);

  useEffect(() => {
    let disposed = false;
    let observer: ResizeObserver | null = null;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const fail = (reason?: unknown) => {
      if (disposed) return;
      renderRef.current = null;
      canvas.dataset.rendererState = "failed";
      canvas.dataset.rendererError = reason instanceof Error ? reason.message : "WebGL renderer unavailable.";
      onStateChange("failed");
    };

    if (forceFailure) {
      fail();
      return;
    }

    const initializationStart = performance.now();
    canvas.dataset.rendererState = "initializing";
    onStateChange("initializing");

    const onContextLost = (event: Event) => {
      event.preventDefault();
      fail();
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: false,
    });
    if (!gl) {
      fail();
      return () => canvas.removeEventListener("webglcontextlost", onContextLost);
    }

    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    const textures: WebGLTexture[] = [];

    Promise.all([loadImage(approachSrc), loadImage(horizonSrc)])
      .then(([approachImage, horizonImage]) => {
        if (disposed) return;
        program = createProgram(gl);
        buffer = gl.createBuffer();
        if (!buffer) throw new Error("Unable to allocate renderer geometry.");
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
          gl.STATIC_DRAW,
        );
        gl.useProgram(program);
        const position = gl.getAttribLocation(program, "a_position");
        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
        textures.push(createTexture(gl, approachImage, 0), createTexture(gl, horizonImage, 1));
        gl.uniform1i(gl.getUniformLocation(program, "u_approach"), 0);
        gl.uniform1i(gl.getUniformLocation(program, "u_horizon"), 1);
        gl.uniform1f(gl.getUniformLocation(program, "u_approach_aspect"), approachImage.naturalWidth / approachImage.naturalHeight);
        gl.uniform1f(gl.getUniformLocation(program, "u_horizon_aspect"), horizonImage.naturalWidth / horizonImage.naturalHeight);

        const render = (nextProgress: number) => {
          if (disposed || !program) return;
          const rect = canvas.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          const width = Math.max(1, Math.round(rect.width * dpr));
          const height = Math.max(1, Math.round(rect.height * dpr));
          if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
          }
          gl.viewport(0, 0, width, height);
          gl.useProgram(program);
          gl.uniform1f(gl.getUniformLocation(program, "u_progress"), nextProgress);
          gl.uniform1f(gl.getUniformLocation(program, "u_aspect"), width / height);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        };

        renderRef.current = render;
        render(progressRef.current);
        observer = new ResizeObserver(() => renderRef.current?.(progressRef.current));
        observer.observe(canvas);
        const initializationMs = performance.now() - initializationStart;
        canvas.dataset.rendererState = "ready";
        canvas.dataset.initializationMs = initializationMs.toFixed(2);
        performance.measure?.("phase10b-engine-b-initialization", {
          start: initializationStart,
          end: performance.now(),
        });
        onStateChange("ready", initializationMs);
      })
      .catch(fail);

    return () => {
      disposed = true;
      observer?.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      renderRef.current = null;
      textures.forEach((texture) => gl.deleteTexture(texture));
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
    };
  }, [approachSrc, forceFailure, horizonSrc, onStateChange]);

  useEffect(() => {
    progressRef.current = progress;
    renderRef.current?.(progress);
  }, [progress]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.advancedCanvas}
      data-phase10b-home-renderer="webgl2"
      data-renderer-state="initializing"
      aria-hidden="true"
    />
  );
}
