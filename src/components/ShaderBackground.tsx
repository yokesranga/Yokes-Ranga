import { useEffect, useRef } from 'react';

export default function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animationFrameId: number;
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    // Synchronize drawing buffer with layout
    const syncSize = () => {
      const w = canvas.parentElement?.clientWidth || window.innerWidth;
      const h = canvas.parentElement?.clientHeight || window.innerHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    // Listen to resize
    const resizeObserver = new ResizeObserver(() => syncSize());
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }
    syncSize();

    // Shader Source Code
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision highp float;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      varying vec2 v_texCoord;

      void main() {
        vec2 uv = v_texCoord;
        
        // Flowing luxury liquid silk effect
        float noise = sin(uv.x * 2.8 + u_time * 0.15) * cos(uv.y * 1.8 - u_time * 0.22);
        noise += sin(uv.y * 4.5 + u_time * 0.35) * 0.45;
        
        // Luxury palettes: Deep leather/cognac brown (#3e2723), infinite dark, subtle blue/silver shimmer
        vec3 colorBase = vec3(0.06, 0.05, 0.05); // Rich deep obsidian charcoal
        vec3 colorLuxury = vec3(0.24, 0.15, 0.11); // Royal Brown Cognac (#3E2723)
        vec3 colorAccent = vec3(0.12, 0.12, 0.18); // Cool futuristic silver-blue highlights

        vec3 finalColor = mix(colorBase, colorLuxury, 0.45 + 0.45 * sin(noise + u_time * 0.08));
        finalColor = mix(finalColor, colorAccent, 0.15 * cos(uv.x * 8.0 + u_time * 0.12));
        
        // Micro metal specular reflections or subtle shimmer
        float shimmer = pow(max(0.0, sin(uv.x * 15.0 + uv.y * 15.0 + u_time * 0.4)), 32.0);
        finalColor += vec3(0.38, 0.28, 0.22) * shimmer * 0.25;
        
        // Mild mouse interactivity
        float distToMouse = distance(gl_FragCoord.xy / u_resolution, u_mouse / u_resolution);
        float mouseInfluence = smoothstep(0.25, 0.0, distToMouse);
        finalColor += vec3(0.12, 0.09, 0.07) * mouseInfluence * 0.45;

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    // Compile shader util
    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compilation error: ', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compileShader(gl.VERTEX_SHADER, vsSource);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('WebGL Program link error:', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Buffer setting
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const positionLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    const uTimeLoc = gl.getUniformLocation(program, 'u_time');
    const uResLoc = gl.getUniformLocation(program, 'u_resolution');
    const uMouseLoc = gl.getUniformLocation(program, 'u_mouse');

    let mouseCoords = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = rect.height - (e.clientY - rect.top); // match WebGL vertical layout coords
      mouseCoords = { x, y };
    };

    window.addEventListener('mousemove', handleMouseMove);

    const render = (time: number) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0.08, 0.07, 0.07, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(program);

      if (uTimeLoc) gl.uniform1f(uTimeLoc, time * 0.001);
      if (uResLoc) gl.uniform2f(uResLoc, canvas.width, canvas.height);
      if (uMouseLoc) gl.uniform2f(uMouseLoc, mouseCoords.x, mouseCoords.y);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      gl.deleteBuffer(positionBuffer);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full z-[-1] opacity-55 pointer-events-none">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
