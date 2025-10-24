
const mat4 = {
    create: () => {
    const out = new Float32Array(16);
    out[0] = 1; out[5] = 1; out[10] = 1; out[15] = 1;
    return out;
},
    clone: a => new Float32Array(a),
    identity: out => { out[0]=1; out[1]=0; out[2]=0; out[3]=0; out[4]=0; out[5]=1; out[6]=0; out[7]=0; out[8]=0; out[9]=0; out[10]=1; out[11]=0; out[12]=0; out[13]=0; out[14]=0; out[15]=1; return out; },
    transpose: (out, a) => { if (out === a) { const a01 = a[1], a02 = a[2], a03 = a[3], a12 = a[6], a13 = a[7], a23 = a[11]; out[1] = a[4]; out[2] = a[8]; out[3] = a[12]; out[4] = a01; out[6] = a[9]; out[7] = a[13]; out[8] = a02; out[9] = a12; out[11] = a[14]; out[12] = a03; out[13] = a13; out[14] = a23; } else { out[0] = a[0]; out[1] = a[4]; out[2] = a[8]; out[3] = a[12]; out[4] = a[1]; out[5] = a[5]; out[6] = a[9]; out[7] = a[13]; out[8] = a[2]; out[9] = a[6]; out[10] = a[10]; out[11] = a[14]; out[12] = a[3]; out[13] = a[7]; out[14] = a[11]; out[15] = a[15]; } return out; },
    invert: (out, a) => { const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3], a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7]; const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11], a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15]; const b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10, b02 = a00 * a13 - a03 * a10; const b03 = a01 * a12 - a02 * a11, b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12; const b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30, b08 = a20 * a33 - a23 * a30; const b09 = a21 * a32 - a22 * a31, b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32; let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06; if (!det) return null; det = 1.0 / det; out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det; out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det; out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det; out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det; out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det; out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det; out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det; out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det; out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det; out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det; out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det; out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det; out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det; out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det; out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det; out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det; return out; },
    multiply: (out, a, b) => { const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3], a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7]; const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11], a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15]; let b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3]; out[0] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30; out[1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31; out[2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32; out[3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33; b0 = b[4]; b1 = b[5]; b2 = b[6]; b3 = b[7]; out[4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30; out[5] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31; out[6] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32; out[7] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33; b0 = b[8]; b1 = b[9]; b2 = b[10]; b3 = b[11]; out[8] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30; out[9] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31; out[10] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32; out[11] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33; b0 = b[12]; b1 = b[13]; b2 = b[14]; b3 = b[15]; out[12] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30; out[13] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31; out[14] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32; out[15] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33; return out; },
    translate: (out, a, v) => { const x = v[0], y = v[1], z = v[2]; if (a === out) { out[12] = a[0] * x + a[4] * y + a[8] * z + a[12]; out[13] = a[1] * x + a[5] * y + a[9] * z + a[13]; out[14] = a[2] * x + a[6] * y + a[10] * z + a[14]; out[15] = a[3] * x + a[7] * y + a[11] * z + a[15]; } else { out[0] = a[0]; out[1] = a[1]; out[2] = a[2]; out[3] = a[3]; out[4] = a[4]; out[5] = a[5]; out[6] = a[6]; out[7] = a[7]; out[8] = a[8]; out[9] = a[9]; out[10] = a[10]; out[11] = a[11]; out[12] = a[0] * x + a[4] * y + a[8] * z + a[12]; out[13] = a[1] * x + a[5] * y + a[9] * z + a[13]; out[14] = a[2] * x + a[6] * y + a[10] * z + a[14]; out[15] = a[3] * x + a[7] * y + a[11] * z + a[15]; } return out; },
    rotate: (out, a, rad, axis) => {
        let x = axis[0], y = axis[1], z = axis[2];
        let len = Math.hypot(x, y, z);
        if (len < 0.000001) return null;
        len = 1 / len; x *= len; y *= len; z *= len;
        const s = Math.sin(rad), c = Math.cos(rad), t = 1 - c;
        const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3],
              a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
        const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
        const b00 = x * x * t + c, b01 = y * x * t + z * s, b02 = z * x * t - y * s;
        const b10 = x * y * t - z * s, b11 = y * y * t + c, b12 = z * y * t + x * s;
        const b20 = x * z * t + y * s, b21 = y * z * t - x * s, b22 = z * z * t + c;
        out[0] = a00 * b00 + a10 * b01 + a20 * b02;
        out[1] = a01 * b00 + a11 * b01 + a21 * b02;
        out[2] = a02 * b00 + a12 * b01 + a22 * b02;
        out[3] = a03 * b00 + a13 * b01 + a23 * b02;
        out[4] = a00 * b10 + a10 * b11 + a20 * b12;
        out[5] = a01 * b10 + a11 * b11 + a21 * b12;
        out[6] = a02 * b10 + a12 * b11 + a22 * b12;
        out[7] = a03 * b10 + a13 * b11 + a23 * b12;
        out[8] = a00 * b20 + a10 * b21 + a20 * b22;
        out[9] = a01 * b20 + a11 * b21 + a21 * b22;
        out[10] = a02 * b20 + a12 * b21 + a22 * b22;
        out[11] = a03 * b20 + a13 * b21 + a23 * b22;
        if (a !== out) {
            out[12] = a[12]; out[13] = a[13]; out[14] = a[14]; out[15] = a[15];
        }
        return out;
    },
    lookAt: (out, eye, center, up) => {
        const x0 = eye[0], y0 = eye[1], z0 = eye[2],
              x1 = center[0], y1 = center[1], z1 = center[2],
              x2 = up[0], y2 = up[1], z2 = up[2];
        let zx = x0 - x1, zy = y0 - y1, zz = z0 - z1, len = zx * zx + zy * zy + zz * zz;
        if (len > 0) { len = 1 / Math.sqrt(len); zx *= len; zy *= len; zz *= len; }
        let xx = y2 * zz - z2 * zy, xy = z2 * zx - x2 * zz, xz = x2 * zy - y2 * zx;
        len = xx * xx + xy * xy + xz * xz;
        if (len > 0) { len = 1 / Math.sqrt(len); xx *= len; xy *= len; xz *= len; }
        out[0] = xx; out[1] = xy; out[2] = xz; out[3] = 0;
        out[4] = zy * xz - zz * xy; out[5] = zz * xx - zx * xz; out[6] = zx * xy - zy * xx; out[7] = 0;
        out[8] = zx; out[9] = zy; out[10] = zz; out[11] = 0;
        out[12] = -(xx * x0 + xy * y0 + xz * z0);
        out[13] = -(out[4] * x0 + out[5] * y0 + out[6] * z0);
        out[14] = -(zx * x0 + zy * y0 + zz * z0);
        out[15] = 1;
        return out;
    },
    perspective: (out, fovy, aspect, near, far) => { const f = 1.0 / Math.tan(fovy / 2); out[0] = f / aspect; out[1] = 0; out[2] = 0; out[3] = 0; out[4] = 0; out[5] = f; out[6] = 0; out[7] = 0; out[8] = 0; out[9] = 0; out[11] = -1; out[15] = 0; if (far != null && far !== Infinity) { const nf = 1 / (near - far); out[10] = (far + near) * nf; out[14] = 2 * far * near * nf; } else { out[10] = -1; out[14] = -2 * near; } return out; },
    scale: (out, a, v) => { const x = v[0], y = v[1], z = v[2]; out[0] = a[0] * x; out[1] = a[1] * x; out[2] = a[2] * x; out[3] = a[3] * x; out[4] = a[4] * y; out[5] = a[5] * y; out[6] = a[6] * y; out[7] = a[7] * y; out[8] = a[8] * z; out[9] = a[9] * z; out[10] = a[10] * z; out[11] = a[11] * z; out[12] = a[12]; out[13] = a[13]; out[14] = a[14]; out[15] = a[15]; return out; }
};

const degToRad = (d) => d * Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t;

const libs = {
    initWebGL: (canvas) => {
        const gl = canvas.getContext('webgl', { alpha: true });
        if (!gl) { alert('WebGL not supported!'); return null; }
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0.1, 0.1, 0.2, 1.0);
        gl.enable(gl.DEPTH_TEST);
        gl.enable(gl.CULL_FACE);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        return gl;
    },
    createShaderProgram: (gl, vsSource, fsSource) => { const loadShader = (type, source) => { const shader = gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader); if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { console.error('Shader compile error:', gl.getShaderInfoLog(shader)); gl.deleteShader(shader); return null; } return shader; }; const vertexShader = loadShader(gl.VERTEX_SHADER, vsSource); const fragmentShader = loadShader(gl.FRAGMENT_SHADER, fsSource); const shaderProgram = gl.createProgram(); gl.attachShader(shaderProgram, vertexShader); gl.attachShader(shaderProgram, fragmentShader); gl.linkProgram(shaderProgram); if (!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS)) { console.error('Program link error:', gl.getProgramInfoLog(shaderProgram)); return null; } return shaderProgram; },
    normalizeVector: (v) => { const len = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); if (len < 0.000001) return [0, 0, 0]; return [v[0] / len, v[1] / len, v[2] / len]; },
    applyTransform: (geometry, matrix) => {
        const newVertices = new Float32Array(geometry.vertices.length);
        const newNormals = new Float32Array(geometry.normals.length);
        const normalMatrix = mat4.create();
        mat4.invert(normalMatrix, matrix);
        mat4.transpose(normalMatrix, normalMatrix);
        for (let i = 0; i < geometry.vertices.length; i += 3) {
            const v = [geometry.vertices[i], geometry.vertices[i + 1], geometry.vertices[i + 2], 1];
            const n = [geometry.normals[i], geometry.normals[i + 1], geometry.normals[i + 2], 0];
            const transformedV = [ v[0] * matrix[0] + v[1] * matrix[4] + v[2] * matrix[8] + v[3] * matrix[12], v[0] * matrix[1] + v[1] * matrix[5] + v[2] * matrix[9] + v[3] * matrix[13], v[0] * matrix[2] + v[1] * matrix[6] + v[2] * matrix[10] + v[3] * matrix[14], ];
            newVertices[i] = transformedV[0]; newVertices[i + 1] = transformedV[1]; newVertices[i + 2] = transformedV[2];
            const transformedN = [ n[0] * normalMatrix[0] + n[1] * normalMatrix[4] + n[2] * normalMatrix[8], n[0] * normalMatrix[1] + n[1] * normalMatrix[5] + n[2] * normalMatrix[9], n[0] * normalMatrix[2] + n[1] * normalMatrix[6] + n[2] * normalMatrix[10], ];
            const normalizedN = libs.normalizeVector(transformedN);
            newNormals[i] = normalizedN[0]; newNormals[i + 1] = normalizedN[1]; newNormals[i + 2] = normalizedN[2];
        }
        return { vertices: new Float32Array(newVertices), normals: new Float32Array(newNormals) };
    },
    createEllipsoid: (rx, ry, rz, segments, pinchFactorTop = 0, pinchFactorBottom = 0, taperFactorTop = 1.0, taperFactorBottom = 1.0) => {
const vertices = [], normals = [], points = [];
for (let i = 0; i <= segments; i++) {
    const latAngle = Math.PI * (-0.5 + i / segments);
    const y = ry * Math.sin(latAngle);
    const cosLat = Math.cos(latAngle);
    // Calculate t for taper interpolation (0 at bottom, 1 at top)
    const t = ry === 0 ? 0.5 : (y + ry) / (2 * ry);
    const currentTaperScale = taperFactorBottom + (taperFactorTop - taperFactorBottom) * t;
    const currentRx = rx * currentTaperScale;
    const currentRz = rz * currentTaperScale;

    const row = [];
    for (let j = 0; j <= segments; j++) {
        const lonAngle = 2 * Math.PI * j / segments;
        let x = currentRx * Math.cos(lonAngle) * cosLat;
        let z = currentRz * Math.sin(lonAngle) * cosLat;

        // Apply Pinching
        if (pinchFactorTop > 0 && y > 0) {
            // Use pow for smoother pinching near the pole
            const scale = 1.0 - Math.pow(y / ry, 2) * pinchFactorTop;
            x *= scale; z *= scale;
        } else if (pinchFactorBottom > 0 && y < 0) {
            const scale = 1.0 - Math.pow(y / ry, 2) * pinchFactorBottom;
            x *= scale; z *= scale;
        }

        // Calculate normal based on original ellipsoid shape before taper/pinch for smoother shading
        const nx_orig = (rx === 0) ? 0 : x / (rx * rx); // Use original rx
        const ny_orig = (ry === 0) ? Math.sign(y) : y / (ry * ry); // Use original ry
        const nz_orig = (rz === 0) ? 0 : z / (rz * rz); // Use original rz

        row.push({
            pos: [x, y, z],
            norm: libs.normalizeVector([nx_orig, ny_orig, nz_orig]) // Use libs.normalizeVector
        });
    }
    points.push(row);
}
for (let i = 0; i < segments; i++) {
    for (let j = 0; j < segments; j++) {
        const p1 = points[i][j], p2 = points[i][j + 1], p3 = points[i + 1][j], p4 = points[i + 1][j + 1];
        vertices.push(...p1.pos, ...p3.pos, ...p2.pos);
        normals.push(...p1.norm, ...p3.norm, ...p2.norm);
        vertices.push(...p3.pos, ...p4.pos, ...p2.pos);
        normals.push(...p3.norm, ...p4.norm, ...p2.norm);
    }
}
return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) };
},
    createSphere: (radius, segments) => libs.createEllipsoid(radius, radius, radius, segments),
    addFace: (vertices, normals, p1, p2, p3, p4, norm) => {
        vertices.push(...p1, ...p2, ...p3);
        if (norm) {
            normals.push(...norm, ...norm, ...norm);
        }
        if (p4) {
            vertices.push(...p1, ...p3, ...p4);
            if (norm) {
                normals.push(...norm, ...norm, ...norm);
            }
        }
    },
    createCone: (bottomRadius, topRadius, height, segments) => {
        const vertices = [], normals = [];
        const halfHeight = height / 2;
        const topCenter = [0, halfHeight, 0];
        const bottomCenter = [0, -halfHeight, 0];
        const topPoints = [], bottomPoints = [], wallNormals = [];

        const deltaRadius = bottomRadius - topRadius;
        const wallAngle = Math.atan2(deltaRadius, height);
        const wallNormalY = Math.sin(wallAngle);
        const wallNormalXZ = Math.cos(wallAngle);

        for (let i = 0; i <= segments; i++) {
            const angle = (i / segments) * 2 * Math.PI;
            const cosA = Math.cos(angle);
            const sinA = Math.sin(angle);

            topPoints.push([topRadius * cosA, halfHeight, topRadius * sinA]);
            bottomPoints.push([bottomRadius * cosA, -halfHeight, bottomRadius * sinA]);

            const normal = [cosA * wallNormalXZ, wallNormalY, sinA * wallNormalXZ];
            wallNormals.push(normal);
        }

        for (let i = 0; i < segments; i++) {
            const p1_top = topPoints[i], p2_top = topPoints[i+1];
            const p1_bottom = bottomPoints[i], p2_bottom = bottomPoints[i+1];
            const n1 = wallNormals[i], n2 = wallNormals[i+1];

            if (topRadius > 0.001) {
                vertices.push(...topCenter, ...p2_top, ...p1_top);
                normals.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
            }
            if (bottomRadius > 0.001) {
                vertices.push(...bottomCenter, ...p1_bottom, ...p2_bottom);
                normals.push(0, -1, 0, 0, -1, 0, 0, -1, 0);
            }
            vertices.push(...p1_bottom, ...p1_top, ...p2_bottom);
            normals.push(...n1, ...n1, ...n2);
            vertices.push(...p2_bottom, ...p1_top, ...p2_top);
            normals.push(...n2, ...n1, ...n2);
        }
        return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) };
    },
    createCrystal: function(gl, radius, height) {
        const vertices = [
            // Puncak atas
            0, height / 2, 0,
            // Bagian tengah
            -radius, 0, 0,
            0, 0, radius,
            radius, 0, 0,
            0, 0, -radius,
            // Puncak bawah
            0, -height / 2, 0,
        ];

        const indices = [
            // Sisi atas
            0, 1, 2,
            0, 2, 3,
            0, 3, 4,
            0, 4, 1,
            // Sisi bawah
            5, 2, 1,
            5, 3, 2,
            5, 4, 3,
            5, 1, 4,
        ];

        const normals = [];
        for (let i = 0; i < vertices.length; i += 3) {
            normals.push(vertices[i], vertices[i+1], vertices[i+2]);
        }

        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);

        const positionBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

        const normalBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(normals), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(1);
        gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);

        const indexBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

        gl.bindVertexArray(null);

        return { vao: vao, count: indices.length };
    },
    createCube: (width, height, depth) => {
        const w = width / 2;
        const h = height / 2;
        const d = depth / 2;
        const vertices = [];
        const normals = [];
        const p = [
            [-w, -h,  d], [ w, -h,  d], [ w,  h,  d], [-w,  h,  d],
            [-w, -h, -d], [ w, -h, -d], [ w,  h, -d], [-w,  h, -d]
        ];
        libs.addFace(vertices, normals, p[0], p[1], p[2], p[3], [0, 0, 1]);
        libs.addFace(vertices, normals, p[5], p[4], p[7], p[6], [0, 0, -1]);
        libs.addFace(vertices, normals, p[3], p[2], p[6], p[7], [0, 1, 0]);
        libs.addFace(vertices, normals, p[4], p[5], p[1], p[0], [0, -1, 0]);
        libs.addFace(vertices, normals, p[1], p[5], p[6], p[2], [1, 0, 0]);
        libs.addFace(vertices, normals, p[4], p[0], p[3], p[7], [-1, 0, 0]);
        return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) };
    },
    createGround: (size) => {
            const s = size / 2;
            // Balik urutan vertex v2 dan v3 agar normal mengarah ke atas
            const vertices = [
                -s, 0, -s,  -s, 0,  s,   s, 0, -s,  // Segitiga 1 (diubah)
                -s, 0,  s,   s, 0,  s,   s, 0, -s   // Segitiga 2 (diubah)
            ];
            // Pastikan normal mengarah ke atas
            const normals = [
                0, 1, 0,   0, 1, 0,   0, 1, 0,
                0, 1, 0,   0, 1, 0,   0, 1, 0
            ];
            return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) };
        },
    createTail: (length, segments, numSegmentsAlongPath, baseRadius = 0.2, tipRadius = 0.12) => { // <-- UBAH baseRadius default menjadi 0.2
        const vertices = [], normals = [], pathPoints = [];
        const p0 = [0, 0, 0];
        const p1 = [0, -length * 0.4, -length * 0.5];
        const p2 = [-length * 0.7, -length * 0.7, -length * 0.2];
        const p3 = [-length * 0.5, -length * 0.9, length * 0.4];

        const getRadius = t => {
            const tipStart = 0.8;
            
            const smoothStartT = 0.05; // Lebih cepat transisi dari 0 ke baseRadius (5% panjang)
            const startRadius = 0.1;   // <-- Radius di titik sambungan (lebih besar dari 0.05 sebelumnya)

            if (t < smoothStartT) {
                const t_smooth = t / smoothStartT; // Normalisasi t (0 ke 1)
                return lerp(startRadius, baseRadius, t_smooth);
            }
            else if (t < tipStart) { 
                const t_remap = (t - smoothStartT) / (tipStart - smoothStartT);
                return baseRadius + (tipRadius - baseRadius) * t_remap;
            } 
            else { 
                const tipT = (t - tipStart) / (1 - tipStart);
                const swell = Math.sin(tipT * Math.PI) * (tipRadius * 1.5);
                return tipRadius + swell;
            }
        };
        // --- AKHIR MODIFIKASI GETRADIUS ---

        for (let i = 0; i <= numSegmentsAlongPath; i++) {
            const t = i / numSegmentsAlongPath;
            const mt = 1 - t;
            const x = mt ** 3 * p0[0] + 3 * mt ** 2 * t * p1[0] + 3 * mt * t ** 2 * p2[0] + t ** 3 * p3[0];
            const y = mt ** 3 * p0[1] + 3 * mt ** 2 * t * p1[1] + 3 * mt * t ** 2 * p2[1] + t ** 3 * p3[1];
            const z = mt ** 3 * p0[2] + 3 * mt ** 2 * t * p1[2] + 3 * mt * t ** 2 * p2[2] + t ** 3 * p3[2];
            pathPoints.push([x, y, z]);
        }

        // ... Sisa fungsi createTail (dari "for (let i = 0; i < numSegmentsAlongPath; i++) { ...")
        // TIDAK BERUBAH ...
        for (let i = 0; i < numSegmentsAlongPath; i++) {
            const pCurrent = pathPoints[i], pNext = pathPoints[i + 1];
            const tCurrent = i / numSegmentsAlongPath;
            const tNext = (i + 1) / numSegmentsAlongPath;
            const currentRadius = getRadius(tCurrent);
            const nextRadius = getRadius(tNext);
            const direction = libs.normalizeVector([pNext[0] - pCurrent[0], pNext[1] - pCurrent[1], pNext[2] - pCurrent[2]]);
            let up = [0, 1, 0];
            if (Math.abs(direction[1]) > 0.95) up = [0, 0, 1];
            const right = libs.normalizeVector([direction[1] * up[2] - direction[2] * up[1], direction[2] * up[0] - direction[0] * up[2], direction[0] * up[1] - direction[1] * up[0]]);
            up = libs.normalizeVector([right[1] * direction[2] - right[2] * direction[1], right[2] * direction[0] - right[0] * direction[2], right[0] * direction[1] - right[1] * direction[0]]);
            const currentProfile = [], nextProfile = [];
            for (let j = 0; j <= segments; j++) {
                const angle = 2 * Math.PI * j / segments, cosAngle = Math.cos(angle), sinAngle = Math.sin(angle);
                const currentX = pCurrent[0] + currentRadius * (right[0] * cosAngle + up[0] * sinAngle), currentY = pCurrent[1] + currentRadius * (right[1] * cosAngle + up[1] * sinAngle), currentZ = pCurrent[2] + currentRadius * (right[2] * cosAngle + up[2] * sinAngle);
                currentProfile.push({ pos: [currentX, currentY, currentZ], norm: libs.normalizeVector([currentX - pCurrent[0], currentY - pCurrent[1], currentZ - pCurrent[2]]) });
                const nextX = pNext[0] + nextRadius * (right[0] * cosAngle + up[0] * sinAngle), nextY = pNext[1] + nextRadius * (right[1] * cosAngle + up[1] * sinAngle), nextZ = pNext[2] + nextRadius * (right[2] * cosAngle + up[2] * sinAngle);
                nextProfile.push({ pos: [nextX, nextY, nextZ], norm: libs.normalizeVector([nextX - pNext[0], nextY - pNext[1], nextZ - pNext[2]]) });
            }
            for (let j = 0; j < segments; j++) {
                const p1 = currentProfile[j], p2 = currentProfile[j + 1], p3 = nextProfile[j], p4 = nextProfile[j + 1];
                vertices.push(...p1.pos, ...p3.pos, ...p2.pos); normals.push(...p1.norm, ...p3.norm, ...p2.norm);
                vertices.push(...p3.pos, ...p4.pos, ...p2.pos); normals.push(...p3.norm, ...p4.norm, ...p2.norm);
            }
        }
        const tipCenter = pathPoints[pathPoints.length - 1];
        const pBeforeTip = pathPoints[pathPoints.length - 2];
        let finalDirectionRaw = [tipCenter[0] - pBeforeTip[0], tipCenter[1] - pBeforeTip[1], tipCenter[2] - pBeforeTip[2]];
        if (Math.hypot(...finalDirectionRaw) < 0.000001) {
            finalDirectionRaw = [0, -1, 0];
        }
        let finalDirection = libs.normalizeVector(finalDirectionRaw);
        if (!finalDirection || finalDirection.length < 3 || finalDirection.every(v => v === 0)) {
            finalDirection = [0, -1, 0];
        }
        const finalRadius = getRadius(1.0);
        let up_tip = [0, 1, 0];
        if (Math.abs(finalDirection[1]) > 0.95) up_tip = [0, 0, 1];
        const finalRight = libs.normalizeVector([
            finalDirection[1] * up_tip[2] - finalDirection[2] * up_tip[1],
            finalDirection[2] * up_tip[0] - finalDirection[0] * up_tip[2],
            finalDirection[0] * up_tip[1] - finalDirection[1] * up_tip[0]
        ]);
        const finalUp = libs.normalizeVector([
            finalRight[1] * finalDirection[2] - finalRight[2] * finalDirection[1],
            finalRight[2] * finalDirection[0] - finalRight[0] * finalDirection[2],
            finalRight[0] * finalDirection[1] - finalRight[1] * finalDirection[0]
        ]);
        const tipProfile = [];
        for (let j = 0; j <= segments; j++) {
            const angle = 2 * Math.PI * j / segments, cosAngle = Math.cos(angle), sinAngle = Math.sin(angle);
            const x = tipCenter[0] + finalRadius * (finalRight[0] * cosAngle + finalUp[0] * sinAngle);
            const y = tipCenter[1] + finalRadius * (finalRight[1] * cosAngle + finalUp[1] * sinAngle);
            const z = tipCenter[2] + finalRadius * (finalRight[2] * cosAngle + finalUp[2] * sinAngle);
            tipProfile.push([x, y, z]);
        }
        for (let j = 0; j < segments; j++) {
            const p1 = tipProfile[j];
            const p2 = tipProfile[j+1];
            vertices.push(...p1, ...p2, ...tipCenter);
            normals.push(...finalDirection, ...finalDirection, ...finalDirection);
        }
        return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) };
    },

    createMewtwoHand: (segments) => {
        const allVertices = [], allNormals = [];

        const palmGeom = libs.createEllipsoid(0.1, 0.04, 0.1, segments);

        const fingerSegment1Geom = libs.createEllipsoid(0.035, 0.08, 0.035, Math.max(8, segments / 2));
        const fingerSegment2Geom = libs.createEllipsoid(0.03, 0.08, 0.03, Math.max(8, segments / 2));
        const fingerTipGeom = libs.createSphere(0.05, Math.max(8, segments / 2));

        const thumbSegment1Geom = libs.createEllipsoid(0.04, 0.07, 0.04, Math.max(8, segments / 2));
        const thumbSegment2Geom = libs.createEllipsoid(0.035, 0.07, 0.035, Math.max(8, segments / 2));
        const thumbTipGeom = libs.createSphere(0.06, Math.max(8, segments / 2));

        const addPart = (geom, transform) => {
            const transformedPart = libs.applyTransform(geom, transform);
            allVertices.push(...transformedPart.vertices);
            allNormals.push(...transformedPart.normals);
        };

        let palmTransform = mat4.create();
        mat4.translate(palmTransform, palmTransform, [0, 0.0, 0.02]);
        addPart(palmGeom, palmTransform);

        // Jari Tengah
        let f1BaseTransform = mat4.create();
        mat4.translate(f1BaseTransform, f1BaseTransform, [0.0, 0.0, 0.1]);
        mat4.rotate(f1BaseTransform, f1BaseTransform, degToRad(100), [1, 0, 0]);
        addPart(fingerSegment1Geom, f1BaseTransform);
        let f1MidTransform = mat4.clone(f1BaseTransform);
        mat4.translate(f1MidTransform, f1MidTransform, [0.0, 0.08, 0.0]);
        mat4.rotate(f1MidTransform, f1MidTransform, degToRad(30), [1, 0, 0]);
        addPart(fingerSegment2Geom, f1MidTransform);
        let f1TipTransform = mat4.clone(f1MidTransform);
        mat4.translate(f1TipTransform, f1TipTransform, [0.0, 0.08, 0.0]);
        addPart(fingerTipGeom, f1TipTransform);

        // Jari Kiri (Index)
        let f2BaseTransform = mat4.create();
        mat4.translate(f2BaseTransform, f2BaseTransform, [-0.07, 0.0, 0.08]);
        mat4.rotate(f2BaseTransform, f2BaseTransform, degToRad(-15), [0, 1, 0]);
        mat4.rotate(f2BaseTransform, f2BaseTransform, degToRad(105), [1, 0, 0]);
        addPart(fingerSegment1Geom, f2BaseTransform);
        let f2MidTransform = mat4.clone(f2BaseTransform);
        mat4.translate(f2MidTransform, f2MidTransform, [0.0, 0.08, 0.0]);
        mat4.rotate(f2MidTransform, f2MidTransform, degToRad(35), [1, 0, 0]);
        addPart(fingerSegment2Geom, f2MidTransform);
        let f2TipTransform = mat4.clone(f2MidTransform);
        mat4.translate(f2TipTransform, f2TipTransform, [0.0, 0.08, 0.0]);
        addPart(fingerTipGeom, f2TipTransform);

        // Jari Kanan (Ibu Jari)
        let f3BaseTransform = mat4.create();
        mat4.translate(f3BaseTransform, f3BaseTransform, [0.09, 0.0, 0.05]);
        mat4.rotate(f3BaseTransform, f3BaseTransform, degToRad(45), [0, 1, 0]);
        mat4.rotate(f3BaseTransform, f3BaseTransform, degToRad(80), [1, 0, 0]);
        mat4.rotate(f3BaseTransform, f3BaseTransform, degToRad(20), [0, 0, 1]);
        addPart(thumbSegment1Geom, f3BaseTransform);
        let f3MidTransform = mat4.clone(f3BaseTransform);
        mat4.translate(f3MidTransform, f3MidTransform, [0.0, 0.07, 0.0]);
        mat4.rotate(f3MidTransform, f3MidTransform, degToRad(25), [1, 0, 0]);
        addPart(thumbSegment2Geom, f3MidTransform);
        let f3TipTransform = mat4.clone(f3MidTransform);
        mat4.translate(f3TipTransform, f3TipTransform, [0.0, 0.07, 0.0]);
        addPart(thumbTipGeom, f3TipTransform);

        return { vertices: new Float32Array(allVertices), normals: new Float32Array(allNormals) };
    },

    createDetailedCable: (startPos, endPos, sagHeight, segments, radius) => {
        const vertices = [], normals = [];
        const control1 = [
            startPos[0] + (endPos[0] - startPos[0]) * 1,
            startPos[1] + sagHeight,
            startPos[2] + (endPos[2] - startPos[2]) * 1
        ];
        const control2 = [
            startPos[0] + (endPos[0] - startPos[0]) * 0.9,
            startPos[1] + sagHeight,
            startPos[2] + (endPos[2] - startPos[2]) * 0.9
        ];

        return libs.createCurvedCable(startPos, control1, control2, endPos, radius, 8, segments);
    },
    createMewtwoFoot: (segments) => {
            const allVertices = [], allNormals = [];
            
            // Tiga bagian yang akan menyatu
            // Dasar telapak, lebih tebal dan lebar
            const footBaseGeom = libs.createEllipsoid(0.11, 0.08, 0.12, segments); 
            // Jari-jari (agak lonjong)
            const toeGeom = libs.createEllipsoid(0.08, 0.08, 0.13, segments); 

            const addPart = (geom, transform) => {
                const transformedPart = libs.applyTransform(geom, transform);
                allVertices.push(...transformedPart.vertices);
                allNormals.push(...transformedPart.normals);
            };

            // 1. Dasar telapak, sebagai pusat
            let baseTransform = mat4.create();
            mat4.translate(baseTransform, baseTransform, [0, -0.03, 0.03]); // Sedikit turun dan maju
            addPart(footBaseGeom, baseTransform);

            // 2. Jari kiri, tumpang tindih (overlap) dengan dasar
            let toe1Transform = mat4.clone(baseTransform);
            mat4.translate(toe1Transform, toe1Transform, [-0.07, 0.01, 0.12]); // Maju dan kiri
            mat4.rotate(toe1Transform, toe1Transform, degToRad(-20), [0, 1, 0]);
            addPart(toeGeom, toe1Transform);

            // 3. Jari kanan, tumpang tindih (overlap) dengan dasar
            let toe2Transform = mat4.clone(baseTransform);
            mat4.translate(toe2Transform, toe2Transform, [0.07, 0.01, 0.12]); // Maju dan kanan
            mat4.rotate(toe2Transform, toe2Transform, degToRad(20), [0, 1, 0]);
            addPart(toeGeom, toe2Transform);

            return { vertices: new Float32Array(allVertices), normals: new Float32Array(allNormals) };
        },

    // --- createTorus INI MEMBUAT WARNA WARNI ---
    createTorus: (outerRadius, innerRadius, radialSegments, tubularSegments) => {
        const vertices = [], normals = [], colors = [];

        const hslToRgb = (h, s, l) => {
            let r, g, b;
            if (s == 0) {
                r = g = b = l;
            } else {
                const hue2rgb = (p, q, t) => {
                    if (t < 0) t += 1;
                    if (t > 1) t -= 1;
                    if (t < 1 / 6) return p + (q - p) * 6 * t;
                    if (t < 1 / 2) return q;
                    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
                    return p;
                };
                const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
                const p = 2 * l - q;
                r = hue2rgb(p, q, h + 1 / 3);
                g = hue2rgb(p, q, h);
                b = hue2rgb(p, q, h - 1 / 3);
            }
            return [r, g, b];
        };

        for (let i = 0; i <= radialSegments; i++) {
            const u = i / radialSegments;
            const angleU = u * Math.PI * 2;
            const cosU = Math.cos(angleU), sinU = Math.sin(angleU);
            
            const [r, g, b] = hslToRgb(u, 1.0, 0.7);

            for (let j = 0; j <= tubularSegments; j++) {
                const v = j / tubularSegments * Math.PI * 2;
                const cosV = Math.cos(v), sinV = Math.sin(v);
                
                const x = (outerRadius + innerRadius * cosV) * cosU;
                const y = innerRadius * sinV;
                const z = (outerRadius + innerRadius * cosV) * sinU;
                
                const center_x = outerRadius * cosU;
                const center_z = outerRadius * sinU;
                const norm = libs.normalizeVector([x - center_x, y, z - center_z]);
                
                vertices.push(x, y, z);
                normals.push(norm[0], norm[1], norm[2]);
                colors.push(r, g, b);
            }
        }

        const finalVertices = [], finalNormals = [], finalColors = [];
        for (let i = 0; i < radialSegments; i++) {
            for (let j = 0; j < tubularSegments; j++) {
                const a = i * (tubularSegments + 1) + j;
                const b = (i + 1) * (tubularSegments + 1) + j;
                const c = (i + 1) * (tubularSegments + 1) + j + 1;
                const d = i * (tubularSegments + 1) + j + 1;
                
                const points = [a, b, d,  b, c, d];
                for (const p of points) {
                    finalVertices.push(vertices[p * 3], vertices[p * 3 + 1], vertices[p * 3 + 2]);
                    finalNormals.push(normals[p * 3], normals[p * 3 + 1], normals[p * 3 + 2]);
                    finalColors.push(colors[p * 3], colors[p * 3 + 1], colors[p * 3 + 2]);
                }
            }
        }
        return {
            vertices: new Float32Array(finalVertices),
            normals: new Float32Array(finalNormals),
            colors: new Float32Array(finalColors)
        };
    },

    // --- TAMBAHAN BARU: createTorus_UniformColor ---
    createTorus_UniformColor: (outerRadius, innerRadius, radialSegments, tubularSegments) => { 
        const vertices = [], normals = []; 
        for (let i = 0; i <= radialSegments; i++) { 
            const u = i / radialSegments * Math.PI * 2, cosU = Math.cos(u), sinU = Math.sin(u); 
            for (let j = 0; j <= tubularSegments; j++) { 
                const v = j / tubularSegments * Math.PI * 2, cosV = Math.cos(v), sinV = Math.sin(v); 
                const x = (outerRadius + innerRadius * cosV) * cosU, y = innerRadius * sinV, z = (outerRadius + innerRadius * cosV) * sinU; 
                const center_x = outerRadius * cosU, center_z = outerRadius * sinU; 
                const norm = libs.normalizeVector([x - center_x, y, z - center_z]); 
                vertices.push(x, y, z); 
                normals.push(norm[0], norm[1], norm[2]); 
            } 
        } 
        const finalVertices = [], finalNormals = []; 
        for (let i = 0; i < radialSegments; i++) { 
            for (let j = 0; j < tubularSegments; j++) { 
                const a = i * (tubularSegments + 1) + j, b = (i + 1) * (tubularSegments + 1) + j; 
                const c = (i + 1) * (tubularSegments + 1) + j + 1, d = i * (tubularSegments + 1) + j + 1; 
                const points = [a, b, d, b, c, d]; 
                for (const p of points) { 
                    finalVertices.push(vertices[p * 3], vertices[p * 3 + 1], vertices[p * 3 + 2]); 
                    finalNormals.push(normals[p * 3], normals[p * 3 + 1], normals[p * 3 + 2]); 
                } 
            } 
        } 
        return { vertices: new Float32Array(finalVertices), normals: new Float32Array(finalNormals) }; 
    },
            // --- Fungsi Geometri untuk MEW ---
    createGrassField: (areaSize, bladeCount) => {
        const allVertices = [];
        const allNormals = [];
        // Gunakan createEllipsoid dari 'libs' yang sudah ada
        const bladeGeom = libs.createEllipsoid(0.02, 0.25, 0.02, 4); 
        
        for(let i = 0; i < bladeCount; i++) {
            const x = Math.random() * areaSize - areaSize / 2;
            const z = Math.random() * areaSize - areaSize / 2;
            const transform = mat4.create();
            mat4.translate(transform, transform, [x, 0, z]);
            mat4.rotate(transform, transform, Math.random() * Math.PI, [0, 1, 0]);
            // Gunakan applyTransform dari 'libs' yang sudah ada
            const transformedBlade = libs.applyTransform(bladeGeom, transform);
            allVertices.push(...transformedBlade.vertices);
            allNormals.push(...transformedBlade.normals);
        }
        return { vertices: new Float32Array(allVertices), normals: new Float32Array(allNormals) };
    },
    createCurvedCable: (p0, p1, p2, p3, radius, segments, numSegmentsAlongPath) => {
            const vertices = [], normals = [], pathPoints = [];

            // 1. Hitung semua titik di sepanjang jalur Bézier
            for (let i = 0; i <= numSegmentsAlongPath; i++) {
                const t = i / numSegmentsAlongPath;
                const mt = 1 - t;
                const x = mt ** 3 * p0[0] + 3 * mt ** 2 * t * p1[0] + 3 * mt * t ** 2 * p2[0] + t ** 3 * p3[0];
                const y = mt ** 3 * p0[1] + 3 * mt ** 2 * t * p1[1] + 3 * mt * t ** 2 * p2[1] + t ** 3 * p3[1];
                const z = mt ** 3 * p0[2] + 3 * mt ** 2 * t * p1[2] + 3 * mt * t ** 2 * p2[2] + t ** 3 * p3[2];
                pathPoints.push([x, y, z]);
            }

            // 2. Buat segmen tabung di sepanjang jalur
            for (let i = 0; i < numSegmentsAlongPath; i++) {
                const pCurrent = pathPoints[i];
                const pNext = pathPoints[i + 1];

                // Hitung frame (arah, atas, kanan)
                const direction = libs.normalizeVector([pNext[0] - pCurrent[0], pNext[1] - pCurrent[1], pNext[2] - pCurrent[2]]);
                let up = [0, 1, 0];
                if (Math.abs(direction[1]) > 0.95) up = [0, 0, 1]; // Atasi gimbal lock
                const right = libs.normalizeVector([direction[1] * up[2] - direction[2] * up[1], direction[2] * up[0] - direction[0] * up[2], direction[0] * up[1] - direction[1] * up[0]]);
                up = libs.normalizeVector([right[1] * direction[2] - right[2] * direction[1], right[2] * direction[0] - right[0] * direction[2], right[0] * direction[1] - right[1] * direction[0]]);

                const currentProfile = [], nextProfile = [];

                // Buat profil/cincin di sekitar titik
                for (let j = 0; j <= segments; j++) {
                    const angle = 2 * Math.PI * j / segments, cosAngle = Math.cos(angle), sinAngle = Math.sin(angle);
                    
                    const currentX = pCurrent[0] + radius * (right[0] * cosAngle + up[0] * sinAngle);
                    const currentY = pCurrent[1] + radius * (right[1] * cosAngle + up[1] * sinAngle);
                    const currentZ = pCurrent[2] + radius * (right[2] * cosAngle + up[2] * sinAngle);
                    currentProfile.push({ 
                        pos: [currentX, currentY, currentZ], 
                        norm: libs.normalizeVector([currentX - pCurrent[0], currentY - pCurrent[1], currentZ - pCurrent[2]]) 
                    });

                    const nextX = pNext[0] + radius * (right[0] * cosAngle + up[0] * sinAngle);
                    const nextY = pNext[1] + radius * (right[1] * cosAngle + up[1] * sinAngle);
                    const nextZ = pNext[2] + radius * (right[2] * cosAngle + up[2] * sinAngle);
                    nextProfile.push({ 
                        pos: [nextX, nextY, nextZ], 
                        norm: libs.normalizeVector([nextX - pNext[0], nextY - pNext[1], nextZ - pNext[2]]) 
                    });
                }

                // Jahit/sambungkan kedua cincin
                for (let j = 0; j < segments; j++) {
                    const p1 = currentProfile[j], p2 = currentProfile[j + 1], p3 = nextProfile[j], p4 = nextProfile[j + 1];
                    vertices.push(...p1.pos, ...p3.pos, ...p2.pos); 
                    normals.push(...p1.norm, ...p3.norm, ...p2.norm);
                    vertices.push(...p3.pos, ...p4.pos, ...p2.pos); 
                    normals.push(...p3.norm, ...p4.norm, ...p2.norm);
                }
            }
            
            return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) };
        },

    createMegaMewtwoYHeadTail: (length, segments, numSegmentsAlongPath, baseRadius = 0.5, tipRadius = 0.2) => {
        const vertices = [], normals = [], pathPoints = [];
        const L = length;
        const p0 = [0, 0, 0];
        const p1 = [0, 0.5 * L, -0.25 * L];
        const p2 = [0, -0.5 * L, -0.75 * L];
        const p3 = [0, 0.0, -1.0 * L];

        const getRadius = t => {
            return baseRadius + (tipRadius - baseRadius) * Math.pow(t, 0.7);
        };

        for (let i = 0; i <= numSegmentsAlongPath; i++) {
            const t = i / numSegmentsAlongPath, mt = 1 - t;
            const x = mt ** 3 * p0[0] + 3 * mt ** 2 * t * p1[0] + 3 * mt * t ** 2 * p2[0] + t ** 3 * p3[0];
            const y = mt ** 3 * p0[1] + 3 * mt ** 2 * t * p1[1] + 3 * mt * t ** 2 * p2[1] + t ** 3 * p3[1];
            const z = mt ** 3 * p0[2] + 3 * mt ** 2 * t * p1[2] + 3 * mt * t ** 2 * p2[2] + t ** 3 * p3[2];
            pathPoints.push([x, y, z]);
        }

        for (let i = 0; i < numSegmentsAlongPath; i++) {
            const pCurrent = pathPoints[i], pNext = pathPoints[i + 1];
            const tCurrent = i / numSegmentsAlongPath, tNext = (i + 1) / numSegmentsAlongPath;
            const currentRadius = Math.max(getRadius(tCurrent), 0.001);
            const nextRadius = Math.max(getRadius(tNext), 0.001);

            let directionRaw = [pNext[0] - pCurrent[0], pNext[1] - pCurrent[1], pNext[2] - pCurrent[2]];
            if (Math.hypot(...directionRaw) < 0.00001) {
                if(i > 0) { const pPrev = pathPoints[i-1]; directionRaw = [pCurrent[0] - pPrev[0], pCurrent[1] - pPrev[1], pCurrent[2] - pPrev[2]]; }
                else { directionRaw = [0, 0, -1]; }
                if (Math.hypot(...directionRaw) < 0.00001) { directionRaw = [0, 0, -1]; }
            }
            const direction = libs.normalizeVector(directionRaw); // Use libs.normalizeVector
            let up = [0, 1, 0];
            if (Math.abs(direction[1]) > 0.95) up = [1, 0, 0];
            let right = libs.normalizeVector([ direction[1] * up[2] - direction[2] * up[1], direction[2] * up[0] - direction[0] * up[2], direction[0] * up[1] - direction[1] * up[0] ]); // Use libs.normalizeVector
            if (Math.hypot(...right) < 0.00001) { /* Error handling for right vector */
                up = [1, 0, 0];
                right = [direction[1] * up[2] - direction[2] * up[1], direction[2] * up[0] - direction[0] * up[2], direction[0] * up[1] - direction[1] * up[0]];
                let rightLen = Math.hypot(...right);
                if(rightLen > 0.00001) { right = right.map(c => c/rightLen); } else { right = [1,0,0];}
            }
            up = libs.normalizeVector([ right[1] * direction[2] - right[2] * direction[1], right[2] * direction[0] - right[0] * direction[2], right[0] * direction[1] - right[1] * direction[0] ]); // Use libs.normalizeVector
            if (Math.hypot(...up) < 0.00001) { /* Error handling for up vector */
                let tempUp = Math.abs(direction[0]) > 0.9 ? [0, 1, 0] : [1, 0, 0];
                right = [direction[1] * tempUp[2] - direction[2] * tempUp[1], direction[2] * tempUp[0] - direction[0] * tempUp[2], direction[0] * tempUp[1] - direction[1] * tempUp[0]];
                let rightLen = Math.hypot(...right); right = right.map(c => c/rightLen);
                up = [right[1] * direction[2] - right[2] * direction[1], right[2] * direction[0] - right[0] * direction[2], right[0] * direction[1] - right[1] * direction[0]];
                let upLen = Math.hypot(...up); up = up.map(c => c/upLen);
            }


            const currentProfile = [], nextProfile = [];
            for (let j = 0; j <= segments; j++) {
                const angle = 2 * Math.PI * j / segments;
                const cosAngle = Math.cos(angle); const sinAngle = Math.sin(angle);
                const currentX = pCurrent[0] + currentRadius * (right[0] * cosAngle + up[0] * sinAngle);
                const currentY = pCurrent[1] + currentRadius * (right[1] * cosAngle + up[1] * sinAngle);
                const currentZ = pCurrent[2] + currentRadius * (right[2] * cosAngle + up[2] * sinAngle);
                const currentNorm = libs.normalizeVector([currentX - pCurrent[0], currentY - pCurrent[1], currentZ - pCurrent[2]]); // Use libs.normalizeVector
                currentProfile.push({ pos: [currentX, currentY, currentZ], norm: currentNorm });
                const nextX = pNext[0] + nextRadius * (right[0] * cosAngle + up[0] * sinAngle);
                const nextY = pNext[1] + nextRadius * (right[1] * cosAngle + up[1] * sinAngle);
                const nextZ = pNext[2] + nextRadius * (right[2] * cosAngle + up[2] * sinAngle);
                const nextNorm = libs.normalizeVector([nextX - pNext[0], nextY - pNext[1], nextZ - pNext[2]]); // Use libs.normalizeVector
                nextProfile.push({ pos: [nextX, nextY, nextZ], norm: nextNorm });
            }
            for (let j = 0; j < segments; j++) {
                const p1 = currentProfile[j], p2 = currentProfile[j + 1];
                const p3 = nextProfile[j], p4 = nextProfile[j + 1];
                vertices.push(...p1.pos, ...p3.pos, ...p2.pos);
                normals.push(...p1.norm, ...p3.norm, ...p2.norm);
                vertices.push(...p3.pos, ...p4.pos, ...p2.pos);
                normals.push(...p3.norm, ...p4.norm, ...p2.norm);
            }
        }
        return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) };
    },

    createCurvedHorn: (options) => {
        const { length = 0.5, pathSegments = 20, radialSegments = 12, curveAngle = 60, baseRadiusX = 0.08, baseRadiusZ = 0.03, taper = 0.95 } = options;
        const vertices = [], normals = [], profiles = [];
        const curveRadius = length / degToRad(curveAngle);

        for (let i = 0; i <= pathSegments; i++) {
            const t = i / pathSegments;
            const angle = degToRad(curveAngle) * t;
            const centerX = 0;
            const centerY = curveRadius * Math.sin(angle);
            const centerZ = curveRadius * (Math.cos(angle) - 1);
            const tangent = libs.normalizeVector([0, Math.cos(angle), -Math.sin(angle)]); // Use libs.normalizeVector
            let up = [0, 1, 0];
            if (Math.abs(tangent[1]) > 0.99) up = [1, 0, 0];
            const right = libs.normalizeVector([ tangent[1] * up[2] - tangent[2] * up[1], tangent[2] * up[0] - tangent[0] * up[2], tangent[0] * up[1] - tangent[1] * up[0] ]); // Use libs.normalizeVector
            up = libs.normalizeVector([ right[1] * tangent[2] - right[2] * tangent[1], right[2] * tangent[0] - right[0] * tangent[2], right[0] * tangent[1] - right[1] * tangent[0] ]); // Use libs.normalizeVector

            const profile = [];
            const scale = 1.0 - (t * taper);
            const currentRadiusX = baseRadiusX * scale;
            const currentRadiusZ = baseRadiusZ * scale;

            for (let j = 0; j <= radialSegments; j++) {
                const radAngle = (j / radialSegments) * Math.PI * 2;
                const cosRad = Math.cos(radAngle), sinRad = Math.sin(radAngle);
                const offsetX = currentRadiusX * cosRad * right[0] + currentRadiusZ * sinRad * up[0];
                const offsetY = currentRadiusX * cosRad * right[1] + currentRadiusZ * sinRad * up[1];
                const offsetZ = currentRadiusX * cosRad * right[2] + currentRadiusZ * sinRad * up[2];
                const pos = [centerX + offsetX, centerY + offsetY, centerZ + offsetZ];
                const norm = libs.normalizeVector([offsetX, offsetY, offsetZ]); // Use libs.normalizeVector
                profile.push({ pos, norm });
            }
            profiles.push(profile);
        }

        for (let i = 0; i < pathSegments; i++) {
            for (let j = 0; j < radialSegments; j++) {
                const p1 = profiles[i][j], p2 = profiles[i][j + 1], p3 = profiles[i + 1][j], p4 = profiles[i + 1][j + 1];
                vertices.push(...p1.pos, ...p3.pos, ...p2.pos); normals.push(...p1.norm, ...p3.norm, ...p2.norm);
                vertices.push(...p3.pos, ...p4.pos, ...p2.pos); normals.push(...p3.norm, ...p4.norm, ...p2.norm);
            }
        }
        return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) };
    },

    createMewtwoLargeHorn: (outerRadius, innerRadius, radialSegments, tubularSegments, heightMultiplier = 1.0, isClosedTorus = true) => {
        const vertices = [], normals = [], points = [];
        const radialAngleRange = isClosedTorus ? Math.PI * 2 : Math.PI;
        const startRadialAngle = isClosedTorus ? 0 : -Math.PI / 2;

        for (let i = 0; i <= radialSegments; i++) {
            const u = startRadialAngle + (i / radialSegments) * radialAngleRange;
            const cosU = Math.cos(u), sinU = Math.sin(u);
            for (let j = 0; j <= tubularSegments; j++) {
                const v = j / tubularSegments * Math.PI * 2;
                const cosV = Math.cos(v), sinV = Math.sin(v);
                // Dynamic radius based on u angle for shaping
                const currentOuterRadius = outerRadius * (1.0 - 0.2 * Math.abs(Math.sin(u / 2)));
                const currentInnerRadius = innerRadius * (1.0 - 0.2 * Math.abs(Math.sin(u / 2)));

                const x = (currentOuterRadius + currentInnerRadius * cosV) * cosU;
                const y = innerRadius * sinV * heightMultiplier; // Apply height multiplier
                const z = (currentOuterRadius + currentInnerRadius * cosV) * sinU;
                const center_x = currentOuterRadius * cosU, center_z = currentOuterRadius * sinU;
                const norm = libs.normalizeVector([x - center_x, y / heightMultiplier, z - center_z]); // Adjust normal Y component
                points.push({ pos: [x, y, z], norm: norm });
            }
        }

        for (let i = 0; i < radialSegments; i++) {
            for (let j = 0; j < tubularSegments; j++) {
                const a = i * (tubularSegments + 1) + j;
                const b = (i + 1) * (tubularSegments + 1) + j;
                const c = (i + 1) * (tubularSegments + 1) + j + 1;
                const d = i * (tubularSegments + 1) + j + 1;
                // Basic bounds check
                if (c >= points.length || d >= points.length || b >= points.length || a >= points.length) continue;

                const p1 = points[a], p2 = points[b], p3 = points[d], p4 = points[c];
                vertices.push(...p1.pos, ...p2.pos, ...p3.pos); normals.push(...p1.norm, ...p2.norm, ...p3.norm);
                vertices.push(...p2.pos, ...p4.pos, ...p3.pos); normals.push(...p2.norm, ...p4.norm, ...p3.norm);
            }
        }
        return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) };
    },

    // Geometry for ONE finger (Mega Mewtwo Y) - will be transformed multiple times
    createMegaMewtwoYFinger: (segments) => {
        // Creates a single finger geometry, more rounded at the tip
        return libs.createEllipsoid(0.04, 0.04, 0.09, segments, 0.0, 0.3); // Use updated createEllipsoid
    },

    // Geometry for ONE toe (Mega Mewtwo Y) - will be transformed multiple times
    createMegaMewtwoYToe: (segments) => {
        const toeWidth = 0.08;
        const toeLength = 0.09;
        const toeThick = 0.08;
        // Create vertical ellipsoid first
        const toeGeomDataVertical = libs.createEllipsoid( // Use updated createEllipsoid
            toeWidth, toeLength, toeThick, segments, 0.0, 0.4
        );
        // Rotate it to be horizontal
        const transform = mat4.create();
        mat4.rotate(transform, transform, degToRad(-90), [1, 0, 0]);
        return libs.applyTransform(toeGeomDataVertical, transform); // Use libs.applyTransform
    },

    // diganti namanya agar tidak konflik dengan createGround Mewtwo
    createMewGround: (size) => {
        const vertices = [
            -size, 0, -size,
            -size, 0,  size,
             size, 0, -size,
            -size, 0,  size,
             size, 0,  size,
             size, 0, -size
        ];
        const normals = [
            0, 1, 0,   0, 1, 0,   0, 1, 0,
            0, 1, 0,   0, 1, 0,   0, 1, 0
        ];
        return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) };
    },

    createClouds: (cloudCount, areaSize, yMin, yMax) => {
        const allVertices = [];
        const allNormals = [];
        for(let i = 0; i < cloudCount; i++) {
            const cloudCenterX = Math.random() * areaSize - areaSize / 2;
            const cloudCenterY = Math.random() * (yMax - yMin) + yMin;
            const cloudCenterZ = Math.random() * areaSize - areaSize / 2;
            const puffs = 5 + Math.random() * 5;
            for(let j = 0; j < puffs; j++) {
                const puffGeom = libs.createEllipsoid(0.5 + Math.random() * 0.5, 0.3 + Math.random() * 0.3, 0.5 + Math.random() * 0.5, 8);
                const transform = mat4.create();
                mat4.translate(transform, transform, [cloudCenterX + (Math.random() - 0.5) * 2, cloudCenterY + (Math.random() - 0.5) * 0.5, cloudCenterZ + (Math.random() - 0.5) * 2]);
                const transformedPuff = libs.applyTransform(puffGeom, transform);
                allVertices.push(...transformedPuff.vertices);
                allNormals.push(...transformedPuff.normals);
            }
        }
        return { vertices: new Float32Array(allVertices), normals: new Float32Array(allNormals) };
    },

    createSphere_Colorful : (radius, segments) => {
        const vertices = [], normals = [], colors = [], points = [];

        const hslToRgb = (h, s, l) => {
            let r, g, b;
            if (s == 0) { r = g = b = l; }
            else {
                const hue2rgb = (p, q, t) => {
                    if (t < 0) t += 1; if (t > 1) t -= 1;
                    if (t < 1 / 6) return p + (q - p) * 6 * t;
                    if (t < 1 / 2) return q;
                    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
                    return p;
                };
                const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
                const p = 2 * l - q;
                r = hue2rgb(p, q, h + 1 / 3);
                g = hue2rgb(p, q, h);
                b = hue2rgb(p, q, h - 1 / 3);
            }
            return [r, g, b];
        };

        for (let i = 0; i <= segments; i++) {
            const latAngle = Math.PI * (-0.5 + i / segments);
            const y = radius * Math.sin(latAngle);
            const cosLat = Math.cos(latAngle);
            const hue = i / segments; // Hue based on latitude

            const row = [];
            for (let j = 0; j <= segments; j++) {
                const lonAngle = 2 * Math.PI * j / segments;
                const x = radius * Math.cos(lonAngle) * cosLat;
                const z = radius * Math.sin(lonAngle) * cosLat;

                const norm = libs.normalizeVector([x, y, z]);
                // Use latitude for Hue, longitude for Lightness variation?
                const [r, g, b] = hslToRgb(hue, 1.0, 0.6 + Math.sin(lonAngle * 2) * 0.1);

                row.push({
                    pos: [x, y, z],
                    norm: norm,
                    color: [r, g, b]
                });
            }
            points.push(row);
        }

        const finalVertices = [], finalNormals = [], finalColors = [];
        for (let i = 0; i < segments; i++) {
            for (let j = 0; j < segments; j++) {
                const p1 = points[i][j], p2 = points[i][j + 1], p3 = points[i + 1][j], p4 = points[i + 1][j + 1];
                // Triangle 1
                finalVertices.push(...p1.pos, ...p3.pos, ...p2.pos);
                finalNormals.push(...p1.norm, ...p3.norm, ...p2.norm);
                finalColors.push(...p1.color, ...p3.color, ...p2.color);
                // Triangle 2
                finalVertices.push(...p3.pos, ...p4.pos, ...p2.pos);
                finalNormals.push(...p3.norm, ...p4.norm, ...p2.norm);
                finalColors.push(...p3.color, ...p4.color, ...p2.color);
            }
        }
        return {
            vertices: new Float32Array(finalVertices),
            normals: new Float32Array(finalNormals),
            colors: new Float32Array(finalColors)
        };
    },

    createMewHead: (segments) => {
        const allVertices = [], allNormals = [];

        const headGeom = libs.createEllipsoid(0.35, 0.32, 0.35, segments); 
        allVertices.push(...headGeom.vertices);
        allNormals.push(...headGeom.normals);
        
        // createMuzzle ada di bawah
        const muzzleGeom = libs.createMuzzle(0.12, 0.06, 0.10, Math.floor(segments / 2)); 
        const muzzleTransform = mat4.create();
        mat4.translate(muzzleTransform, muzzleTransform, [0.0, -0.12, 0.30]);
        const transformedMuzzle = libs.applyTransform(muzzleGeom, muzzleTransform);
        allVertices.push(...transformedMuzzle.vertices);
        allNormals.push(...transformedMuzzle.normals);

        const earGeom = libs.createEllipsoid(0.12, 0.18, 0.08, Math.floor(segments / 1.5), 0.7);
        const earLeftTransform = mat4.create();
        mat4.translate(earLeftTransform, earLeftTransform, [-0.20, 0.22, 0.0]);
        mat4.rotate(earLeftTransform, earLeftTransform, Math.PI / 6, [0, 0, 1]); 
        mat4.rotate(earLeftTransform, earLeftTransform, -Math.PI / 7, [1, 0, 0]);
        const transformedEarLeft = libs.applyTransform(earGeom, earLeftTransform);
        allVertices.push(...transformedEarLeft.vertices);
        allNormals.push(...transformedEarLeft.normals);

        const earRightTransform = mat4.create();
        mat4.translate(earRightTransform, earRightTransform, [0.20, 0.22, 0.0]);
        mat4.rotate(earRightTransform, earRightTransform, -Math.PI / 6, [0, 0, 1]); 
        mat4.rotate(earRightTransform, earRightTransform, -Math.PI / 7, [1, 0, 0]);
        const transformedEarRight = libs.applyTransform(earGeom, earRightTransform); 
        allVertices.push(...transformedEarRight.vertices);
        allNormals.push(...transformedEarRight.normals);

        return { vertices: new Float32Array(allVertices), normals: new Float32Array(allNormals) };
    },

    createMewBody: (upperRx, upperRy, upperRz, lowerRx, lowerRy, lowerRz, yOffset, segments) => {
        const allVertices = [], allNormals = [];
        
        const upperTorsoGeom = libs.createEllipsoid(upperRx, upperRy, upperRz, segments);
        const transformUpper = mat4.create();
        mat4.translate(transformUpper, transformUpper, [0, yOffset, 0]);
        const transformedUpper = libs.applyTransform(upperTorsoGeom, transformUpper);
        allVertices.push(...transformedUpper.vertices);
        allNormals.push(...transformedUpper.normals);

        const lowerTorsoGeom = libs.createEllipsoid(lowerRx, lowerRy, lowerRz, segments);
        const transformLower = mat4.create();
        mat4.translate(transformLower, transformLower, [0, -yOffset * 0.8, 0]);
        const transformedLower = libs.applyTransform(lowerTorsoGeom, transformLower);
        allVertices.push(...transformedLower.vertices);
        allNormals.push(...transformedLower.normals);

        return { vertices: new Float32Array(allVertices), normals: new Float32Array(allNormals) };
    },

    // diganti namanya agar tidak konflik
    createMewTail: (length, segments, numSegmentsAlongPath) => { 
        const vertices = [], normals = [], pathPoints = []; 
        const p0 = [0, 0, 0]; 
        const p1 = [length * 0.3, length * 0.3, length * 0.4]; 
        const p2 = [length * 0.7, length * 0.8, -length * 0.4]; 
        const p3 = [length * 1.0, length * 0.6, 0]; 
        const getRadius = t => { 
            const baseThickness = 0.04; 
            const tipStart = 0.9; 
            const maxTipRadius = 0.12; 
            if (t < tipStart) { 
                return baseThickness; 
            } else { 
                const tipT = (t - tipStart) / (1 - tipStart); 
                const swell = Math.sin(tipT * Math.PI / 2) * (maxTipRadius - baseThickness); 
                return baseThickness + swell; 
            } 
        }; 
        for (let i = 0; i <= numSegmentsAlongPath; i++) { 
            const t = i / numSegmentsAlongPath; 
            const mt = 1 - t; 
            const x = mt ** 3 * p0[0] + 3 * mt ** 2 * t * p1[0] + 3 * mt * t ** 2 * p2[0] + t ** 3 * p3[0]; 
            const y = mt ** 3 * p0[1] + 3 * mt ** 2 * t * p1[1] + 3 * mt * t ** 2 * p2[1] + t ** 3 * p3[1]; 
            const z = mt ** 3 * p0[2] + 3 * mt ** 2 * t * p1[2] + 3 * mt * t ** 2 * p2[2] + t ** 3 * p3[2]; 
            pathPoints.push([x, y, z]); 
        } 
        for (let i = 0; i < numSegmentsAlongPath; i++) { 
            const pCurrent = pathPoints[i], pNext = pathPoints[i + 1]; 
            const tCurrent = i / numSegmentsAlongPath; 
            const tNext = (i + 1) / numSegmentsAlongPath; 
            const currentRadius = getRadius(tCurrent); 
            const nextRadius = getRadius(tNext); 
            const direction = libs.normalizeVector([pNext[0] - pCurrent[0], pNext[1] - pCurrent[1], pNext[2] - pCurrent[2]]); 
            let up = [0, 1, 0]; 
            if (Math.abs(direction[1]) > 0.95) up = [0, 0, 1]; 
            const right = libs.normalizeVector([direction[1] * up[2] - direction[2] * up[1], direction[2] * up[0] - direction[0] * up[2], direction[0] * up[1] - direction[1] * up[0]]); 
            up = libs.normalizeVector([right[1] * direction[2] - right[2] * direction[1], right[2] * direction[0] - right[0] * direction[2], right[0] * direction[1] - right[1] * direction[0]]); 
            const currentProfile = [], nextProfile = []; 
            for (let j = 0; j <= segments; j++) { 
                const angle = 2 * Math.PI * j / segments, cosAngle = Math.cos(angle), sinAngle = Math.sin(angle); 
                const currentX = pCurrent[0] + currentRadius * (right[0] * cosAngle + up[0] * sinAngle), currentY = pCurrent[1] + currentRadius * (right[1] * cosAngle + up[1] * sinAngle), currentZ = pCurrent[2] + currentRadius * (right[2] * cosAngle + up[2] * sinAngle); 
                currentProfile.push({ pos: [currentX, currentY, currentZ], norm: libs.normalizeVector([currentX - pCurrent[0], currentY - pCurrent[1], currentZ - pCurrent[2]]) }); 
                const nextX = pNext[0] + nextRadius * (right[0] * cosAngle + up[0] * sinAngle), nextY = pNext[1] + nextRadius * (right[1] * cosAngle + up[1] * sinAngle), nextZ = pNext[2] + nextRadius * (right[2] * cosAngle + up[2] * sinAngle); 
                nextProfile.push({ pos: [nextX, nextY, nextZ], norm: libs.normalizeVector([nextX - pNext[0], nextY - pNext[1], nextZ - pNext[2]]) }); 
            } 
            for (let j = 0; j < segments; j++) { 
                const p1 = currentProfile[j], p2 = currentProfile[j + 1], p3 = nextProfile[j], p4 = nextProfile[j + 1]; 
                vertices.push(...p1.pos, ...p3.pos, ...p2.pos); normals.push(...p1.norm, ...p3.norm, ...p2.norm); 
                vertices.push(...p3.pos, ...p4.pos, ...p2.pos); normals.push(...p3.norm, ...p4.norm, ...p2.norm); 
            } 
        } 
        const tipCenter = pathPoints[pathPoints.length - 1]; 
        const pBeforeTip = pathPoints[pathPoints.length - 2]; 
        const finalDirection = libs.normalizeVector([tipCenter[0] - pBeforeTip[0], tipCenter[1] - pBeforeTip[1], tipCenter[2] - pBeforeTip[2]]); 
        const finalRadius = getRadius(1.0); 
        let up = [0, 1, 0]; 
        if (Math.abs(finalDirection[1]) > 0.95) up = [0, 0, 1]; 
        const finalRight = libs.normalizeVector([finalDirection[1] * up[2] - finalDirection[2] * up[1], finalDirection[2] * up[0] - finalDirection[0] * up[2], finalDirection[0] * up[1] - finalDirection[1] * up[0]]); 
        const finalUp = libs.normalizeVector([finalRight[1] * finalDirection[2] - finalRight[2] * finalDirection[1], finalRight[2] * finalDirection[0] - finalRight[0] * finalDirection[2], finalRight[0] * finalDirection[1] - finalRight[1] * finalDirection[0]]); 
        const tipProfile = []; 
        for (let j = 0; j <= segments; j++) { 
            const angle = 2 * Math.PI * j / segments, cosAngle = Math.cos(angle), sinAngle = Math.sin(angle); 
            const x = tipCenter[0] + finalRadius * (finalRight[0] * cosAngle + finalUp[0] * sinAngle); 
            const y = tipCenter[1] + finalRadius * (finalRight[1] * cosAngle + finalUp[1] * sinAngle); 
            const z = tipCenter[2] + finalRadius * (finalRight[2] * cosAngle + finalUp[2] * sinAngle); 
            tipProfile.push([x, y, z]); 
        } 
        for (let j = 0; j < segments; j++) { 
            const p1 = tipProfile[j]; 
            const p2 = tipProfile[j+1]; 
            vertices.push(...p1, ...p2, ...tipCenter); 
            normals.push(...finalDirection, ...finalDirection, ...finalDirection); 
        } 
        return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) }; 
    },
    createMuzzle: (radiusX, radiusY, radiusZ, segments) => libs.createEllipsoid(radiusX, radiusY, radiusZ, segments),

    // diganti namanya agar tidak konflik
    createMewLeg: (thighRadiusX, thighLength, thighRadiusZ, footRadiusX, footRadiusY, footRadiusZ, segments) => {
        const allVertices = [], allNormals = []; 
        
        const thighShape = libs.createEllipsoid(thighRadiusX, thighLength, thighRadiusZ, segments); 
        allVertices.push(...thighShape.vertices); 
        allNormals.push(...thighShape.normals); 
        
        const footShape = libs.createEllipsoid(footRadiusX, footRadiusY, footRadiusZ, segments);
        
        const transformFoot = mat4.create();
        mat4.identity(transformFoot);
        
        const footYOffset = -thighLength * 0.7;
        const footZOffset = footRadiusZ * 0.3;
        mat4.translate(transformFoot, transformFoot, [0, footYOffset, footZOffset]);
        mat4.rotate(transformFoot, transformFoot, Math.PI / 6, [1, 0, 0]);
        
        const transformedFoot = libs.applyTransform(footShape, transformFoot);
        allVertices.push(...transformedFoot.vertices);
        allNormals.push(...transformedFoot.normals);

        const toeRadius = footRadiusX * 0.4;
        const toeLength = footRadiusZ * 0.4;
        const toeSegments = Math.floor(segments / 3); 
        const toeShape = libs.createEllipsoid(toeRadius, toeLength, toeRadius, toeSegments); 

        const toeBaseY = -footRadiusY * 0.3;
        const toeBaseZ = footRadiusZ * 0.7;
        const spreadFactor = footRadiusX * 0.4;

        for (let i = -1; i <= 1; i++) {
            const transformToe = mat4.create();
            
            const zOffset = (i === 0) ? toeLength * 0.2 : 0; 
            const yOffset = (i === 0) ? -toeLength * 0.1 : 0; 
            const xPos = i * spreadFactor;
            
            mat4.translate(transformToe, transformToe, [
                xPos, 
                toeBaseY + yOffset, 
                toeBaseZ + zOffset
            ]);

            mat4.rotate(transformToe, transformToe, Math.PI / 10, [1, 0, 0]);
            mat4.rotate(transformToe, transformToe, i * -Math.PI / 10, [0, 1, 0]);
            
            const finalToeTransform = mat4.create();
            mat4.multiply(finalToeTransform, transformFoot, transformToe); 

            const transformedToe = libs.applyTransform(toeShape, finalToeTransform);
            allVertices.push(...transformedToe.vertices);
            allNormals.push(...transformedToe.normals);
        }

        return { vertices: new Float32Array(allVertices), normals: new Float32Array(allNormals) }; 
    },

    createStar: (outerRadius, innerRadius, points) => {
            const vertices = [], normals = [];
            const angleStep = Math.PI / points;

            // Titik tengah depan dan belakang
            const centerFront = [0, 0, 0.01]; // Sedikit offset Z untuk normal
            const centerBack = [0, 0, -0.01];

            for (let i = 0; i < 2 * points; i++) {
                const radius = (i % 2 === 0) ? outerRadius : innerRadius;
                const angle = i * angleStep;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                const nextRadius = ((i + 1) % 2 === 0) ? outerRadius : innerRadius;
                const nextAngle = (i + 1) * angleStep;
                const nextX = Math.cos(nextAngle) * nextRadius;
                const nextY = Math.sin(nextAngle) * nextRadius;

                const p1 = [x, y, 0];
                const p2 = [nextX, nextY, 0];

                // Sisi depan (normal Z+)
                vertices.push(...centerFront, ...p1, ...p2);
                normals.push(0, 0, 1, 0, 0, 1, 0, 0, 1);

                // Sisi belakang (normal Z-)
                vertices.push(...centerBack, ...p2, ...p1); // Balik urutan untuk normal
                normals.push(0, 0, -1, 0, 0, -1, 0, 0, -1);
            }
            return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) };
        },

    // diganti namanya agar tidak konflik
    createMewArm: (armLength, armRadius, segments) => { 
        const allVertices = [], allNormals = []; 
        const armShape = libs.createEllipsoid(armRadius, armLength, armRadius, segments); 
        allVertices.push(...armShape.vertices); 
        allNormals.push(...armShape.normals); 
        
        const fingerRadius = armRadius * 0.45, fingerLength = armRadius * 0.5; 
        const fingerShape = libs.createEllipsoid(fingerRadius, fingerLength, fingerRadius, Math.floor(segments / 2)); 
        const fingerBaseY = -armLength, spreadFactor = armRadius * 0.5; 
        
        for (let i = -1; i <= 1; i++) { 
            const transform = mat4.create(); 
            mat4.identity(transform); 
            mat4.translate(transform, transform, [ i * spreadFactor, fingerBaseY, armRadius * 0.2 ]); 
            mat4.rotate(transform, transform, i * -Math.PI / 9, [0, 1, 0]); 
            mat4.rotate(transform, transform, Math.PI / 12, [1, 0, 0]); 
            const transformedFinger = libs.applyTransform(fingerShape, transform); 
            allVertices.push(...transformedFinger.vertices); 
            allNormals.push(...transformedFinger.normals); 
        } 
        return { vertices: new Float32Array(allVertices), normals: new Float32Array(allNormals) }; 
    },
    createRoof: (size) => {
            const s = size / 2;
            // Balik urutan vertex v2 dan v3 agar normal mengarah ke bawah
            const vertices = [
                -s, 0, -s,   s, 0, -s,  -s, 0,  s,  // Segitiga 1 (diubah)
                -s, 0,  s,   s, 0, -s,   s, 0,  s   // Segitiga 2 (diubah)
            ];
            // Normal diubah menghadap ke bawah (-Y)
            const normals = [
                0, -1, 0,   0, -1, 0,   0, -1, 0,
                0, -1, 0,   0, -1, 0,   0, -1, 0
            ];
            return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) };
        },
    
    createCylinder: (radius, height, segments) => {
        const vertices = [], normals = [];
        const halfHeight = height / 2;
        const topCenter = [0, halfHeight, 0];
        const bottomCenter = [0, -halfHeight, 0];
        const topPoints = [], bottomPoints = [], wallNormals = [];

        for (let i = 0; i <= segments; i++) {
            const angle = (i / segments) * 2 * Math.PI;
            const cosA = Math.cos(angle);
            const sinA = Math.sin(angle);
            const x = radius * cosA;
            const z = radius * sinA;

            topPoints.push([x, halfHeight, z]);
            bottomPoints.push([x, -halfHeight, z]);
            wallNormals.push([cosA, 0, sinA]);
        }

        for (let i = 0; i < segments; i++) {
            const p1_top = topPoints[i], p2_top = topPoints[i+1];
            const p1_bottom = bottomPoints[i], p2_bottom = bottomPoints[i+1];
            const n1 = wallNormals[i], n2 = wallNormals[i+1];

            vertices.push(...topCenter, ...p2_top, ...p1_top);
            normals.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
            vertices.push(...bottomCenter, ...p1_bottom, ...p2_bottom);
            normals.push(0, -1, 0, 0, -1, 0, 0, -1, 0);
            vertices.push(...p1_bottom, ...p1_top, ...p2_bottom);
            normals.push(...n1, ...n1, ...n2);
            vertices.push(...p2_bottom, ...p1_top, ...p2_top);
            normals.push(...n2, ...n1, ...n2);
        }
        return { vertices: new Float32Array(vertices), normals: new Float32Array(normals) };
    }
    
    
};