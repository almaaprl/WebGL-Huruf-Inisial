function main(){
    var canvas = document.getElementById("myCanvas");
    var gl = canvas.getContext("webgl");

// ====== Panggilan QUAD untuk bikin objek ======
    // Huruf A (kaki kiri) - DIPERBAIKI agar konsisten dengan yang lain
    quad(cubePointsA1, 1, 0, 3, 2, cubeColors[1], cubeNormals[1]); // depan
    quad(cubePointsA1, 2, 3, 7, 6, cubeColors[2], cubeNormals[2]); // atas
    quad(cubePointsA1, 3, 0, 4, 7, cubeColors[3], cubeNormals[3]); // kiri
    quad(cubePointsA1, 0, 1, 5, 4, cubeColors[4], cubeNormals[4]); // bawah
    quad(cubePointsA1, 6, 5, 1, 2, cubeColors[5], cubeNormals[5]); // kanan
    quad(cubePointsA1, 4, 5, 6, 7, cubeColors[6], cubeNormals[6]); // belakang
    
    // Huruf A (kaki kanan)
    quad(cubePointsA2, 1, 0, 3, 2, cubeColors[1], cubeNormals[1]); //depan
    quad(cubePointsA2, 2, 3, 7, 6, cubeColors[2], cubeNormals[2]); //atas
    quad(cubePointsA2, 3, 0, 4, 7, cubeColors[3], cubeNormals[3]); //kiri
    quad(cubePointsA2, 0, 1, 5, 4, cubeColors[4], cubeNormals[4]); //bawah
    quad(cubePointsA2, 6, 5, 1, 2, cubeColors[5], cubeNormals[5]); //kanan
    quad(cubePointsA2, 4, 5, 6, 7, cubeColors[6], cubeNormals[6]); //belakang

    // Huruf A (garis tengah)
    quad(cubePointsA3, 1, 0, 3, 2, cubeColors[1], cubeNormals[1]);
    quad(cubePointsA3, 2, 3, 7, 6, cubeColors[2], cubeNormals[2]);
    quad(cubePointsA3, 3, 0, 4, 7, cubeColors[3], cubeNormals[3]);
    quad(cubePointsA3, 0, 1, 5, 4, cubeColors[4], cubeNormals[4]);
    quad(cubePointsA3, 6, 5, 1, 2, cubeColors[5], cubeNormals[5]);
    quad(cubePointsA3, 4, 5, 6, 7, cubeColors[6], cubeNormals[6]);

    // Huruf L (batang vertikal)
    quad(cubePointsL1, 1, 0, 3, 2, cubeColors[1], cubeNormals[1]);
    quad(cubePointsL1, 2, 3, 7, 6, cubeColors[2], cubeNormals[2]);
    quad(cubePointsL1, 3, 0, 4, 7, cubeColors[3], cubeNormals[3]);
    quad(cubePointsL1, 0, 1, 5, 4, cubeColors[4], cubeNormals[4]);
    quad(cubePointsL1, 6, 5, 1, 2, cubeColors[5], cubeNormals[5]);
    quad(cubePointsL1, 4, 5, 6, 7, cubeColors[6], cubeNormals[6]);

    // Huruf L (alas horizontal)
    quad(cubePointsL2, 1, 0, 3, 2, cubeColors[1], cubeNormals[1]);
    quad(cubePointsL2, 2, 3, 7, 6, cubeColors[2], cubeNormals[2]);
    quad(cubePointsL2, 3, 0, 4, 7, cubeColors[3], cubeNormals[3]);
    quad(cubePointsL2, 0, 1, 5, 4, cubeColors[4], cubeNormals[4]);
    quad(cubePointsL2, 6, 5, 1, 2, cubeColors[5], cubeNormals[5]);
    quad(cubePointsL2, 4, 5, 6, 7, cubeColors[6], cubeNormals[6]);

    // Angka 3 (bagian atas)
    quad(cubePoints3A, 1, 0, 3, 2, cubeColors[1], cubeNormals[1]);
    quad(cubePoints3A, 2, 3, 7, 6, cubeColors[2], cubeNormals[2]);
    quad(cubePoints3A, 3, 0, 4, 7, cubeColors[3], cubeNormals[3]);
    quad(cubePoints3A, 0, 1, 5, 4, cubeColors[4], cubeNormals[4]);
    quad(cubePoints3A, 6, 5, 1, 2, cubeColors[5], cubeNormals[5]);
    quad(cubePoints3A, 4, 5, 6, 7, cubeColors[6], cubeNormals[6]);

    // Angka 3 (tengah)
    quad(cubePoints3B, 1, 0, 3, 2, cubeColors[1], cubeNormals[1]);
    quad(cubePoints3B, 2, 3, 7, 6, cubeColors[2], cubeNormals[2]);
    quad(cubePoints3B, 3, 0, 4, 7, cubeColors[3], cubeNormals[3]);
    quad(cubePoints3B, 0, 1, 5, 4, cubeColors[4], cubeNormals[4]);
    quad(cubePoints3B, 6, 5, 1, 2, cubeColors[5], cubeNormals[5]);
    quad(cubePoints3B, 4, 5, 6, 7, cubeColors[6], cubeNormals[6]);

    // Angka 3 (bawah)
    quad(cubePoints3C, 1, 0, 3, 2, cubeColors[1], cubeNormals[1]);
    quad(cubePoints3C, 2, 3, 7, 6, cubeColors[2], cubeNormals[2]);
    quad(cubePoints3C, 3, 0, 4, 7, cubeColors[3], cubeNormals[3]);
    quad(cubePoints3C, 0, 1, 5, 4, cubeColors[4], cubeNormals[4]);
    quad(cubePoints3C, 6, 5, 1, 2, cubeColors[5], cubeNormals[5]);
    quad(cubePoints3C, 4, 5, 6, 7, cubeColors[6], cubeNormals[6]);

    // Angka 3 (garis tegak kanan)
    quad(cubePoints3D, 1, 0, 3, 2, cubeColors[1], cubeNormals[1]);
    quad(cubePoints3D, 2, 3, 7, 6, cubeColors[2], cubeNormals[2]);
    quad(cubePoints3D, 3, 0, 4, 7, cubeColors[3], cubeNormals[3]);
    quad(cubePoints3D, 0, 1, 5, 4, cubeColors[4], cubeNormals[4]);
    quad(cubePoints3D, 6, 5, 1, 2, cubeColors[5], cubeNormals[5]);
    quad(cubePoints3D, 4, 5, 6, 7, cubeColors[6], cubeNormals[6]);

    // =============================================

    //vertex buffer
    var vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

    //normal buffer
    var normalBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cubeNormals), gl.STATIC_DRAW);

    var vertexShaderCode = document.getElementById("vertexShaderCode").text;

    var vertexShader = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertexShader, vertexShaderCode);
    gl.compileShader(vertexShader);

    var fragmentShaderCode = `
        precision mediump float;
        varying vec3 vPosition;
        varying vec3 vColor;
        varying vec3 vNormal;
        uniform vec3 uAmbientColor;
        uniform float uAmbientIntensity;
        uniform vec3 uDiffuseColor;
        uniform vec3 uDiffusePosition;
        uniform mat3 uNormal;  // Sebagai model matrix-nya vektor normal
        uniform vec3 uViewerPosition;
        void main() {
            // Vektor cahaya = titik sumber cahaya - titik verteks
            vec3 lightPos = uDiffusePosition;
            vec3 vlight = normalize(lightPos - vPosition);
            vec3 normalizedNormal = normalize(uNormal * vNormal);

            vec3 ambient = vColor * uAmbientColor * uAmbientIntensity;

            float cosTheta = dot(normalizedNormal, vlight);
            vec3 diffuse = vec3(0., 0., 0.);
            if (cosTheta > 0.) {
                float diffuseIntensity = cosTheta;
                diffuse = vColor * uDiffuseColor * diffuseIntensity;
            }
            vec3 reflector = reflect(-vlight, normalizedNormal);
            vec3 normalizedReflector = normalize(reflector);
            vec3 normalizedViewer = normalize(uViewerPosition - vPosition);
            float cosPhi = dot(normalizedReflector, normalizedViewer);
            vec3 specular = vec3(0., 0., 0.);
            if (cosPhi > 0.) {
                float shininessConstant = 100.0; 
                float specularIntensity = pow(cosPhi, shininessConstant); 
                specular = vColor * uDiffuseColor * specularIntensity;
            }
            vec3 phong = ambient + diffuse + specular;
            gl_FragColor = vec4(phong, 1.0);
        }
    `;

    var fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fragmentShader, fragmentShaderCode);
    gl.compileShader(fragmentShader);    

    var program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    var aPosition = gl.getAttribLocation(program, "aPosition");
    var aColor = gl.getAttribLocation(program, "aColor");
    var aNormal = gl.getAttribLocation(program, "aNormal");

    gl.vertexAttribPointer(
        aPosition, 
        3, 
        gl.FLOAT, 
        false, 
        9 * Float32Array.BYTES_PER_ELEMENT, 
        0);
    gl.vertexAttribPointer(
        aColor, 
        3, 
        gl.FLOAT, 
        false, 
        9 * Float32Array.BYTES_PER_ELEMENT, 
        3 * Float32Array.BYTES_PER_ELEMENT);
    gl.vertexAttribPointer(
        aNormal, 
        3, 
        gl.FLOAT, 
        false, 
        9 * Float32Array.BYTES_PER_ELEMENT, 
        6 * Float32Array.BYTES_PER_ELEMENT);
    gl.enableVertexAttribArray(aPosition);
    gl.enableVertexAttribArray(aColor);
    gl.enableVertexAttribArray(aNormal);

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.enable(gl.DEPTH_TEST);

    var primitive = gl.TRIANGLES;
    var offset = 0;
    var count = vertices.length / 9;  // Jumlah verteks yang akan digambar

    var model = glMatrix.mat4.create();
    // Scale objek agar tidak terpotong - diperkecil
    glMatrix.mat4.scale(model, model, [1.2, 1.2, 1.2]);
    
    var view = glMatrix.mat4.create();
    var camera = [0, 0, 3.0];
    glMatrix.mat4.lookAt(view,
        camera, // di mana posisi kamera (posisi)
        [0.0, 0.0, 0.0], // ke mana kamera menghadap (vektor) - ke tengah objek
        [0.0, 1.0, 0.0] // ke mana arah atas kamera (vektor)
        );
    var projection = glMatrix.mat4.create();
    glMatrix.mat4.perspective(projection, 
        glMatrix.glMatrix.toRadian(50), // fov disesuaikan agar tidak terpotong
        canvas.width / canvas.height,  // rasio aspek sesuai canvas
        0.5,  // near
        10.0  // far
        );
    var uModel = gl.getUniformLocation(program, 'uModel');
    var uView = gl.getUniformLocation(program, 'uView');
    var uProjection = gl.getUniformLocation(program, 'uProjection');

    var uAmbientColor = gl.getUniformLocation(program, 'uAmbientColor');
    gl.uniform3fv(uAmbientColor, [0.1, 0.1, 0.1]);
    var uAmbientIntensity = gl.getUniformLocation(program, 'uAmbientIntensity');
    gl.uniform1f(uAmbientIntensity, 0.3); //30%
    var uDiffuseColor = gl.getUniformLocation(program, 'uDiffuseColor');
    gl.uniform3fv(uDiffuseColor, [1.0, 1.0, 1.0]);
    
    // PERUBAHAN: Posisi cahaya di pojok kanan atas DEPAN
    // X positif = kanan, Y positif = atas, Z positif = depan (ke arah kamera)
    var uDiffusePosition = gl.getUniformLocation(program, 'uDiffusePosition');
    gl.uniform3fv(uDiffusePosition, [3.0, 3.0, 3.0]);
    
    var uNormal = gl.getUniformLocation(program, 'uNormal');

    var uViewerPosition = gl.getUniformLocation(program, "uViewerPosition");
    gl.uniform3fv(uViewerPosition, camera);

    var theta = glMatrix.glMatrix.toRadian(1); // 1 derajat
    
    // Fungsi reset model yang bisa dipanggil dari IOHandler
    window.resetModel = function() {
        model = glMatrix.mat4.create();
        glMatrix.mat4.scale(model, model, [1.2, 1.2, 1.2]);
        manualRotation = { x: 0, y: 0, z: 0 };
    };
    
    function render() {
        // Rotasi otomatis jika tidak di-pause
        if(!freeze){
            glMatrix.mat4.rotate(model, model, theta, [1.0, 0.0, 0.0]);
        }
        
        // Terapkan rotasi manual dari keyboard
        if(manualRotation.x !== 0) {
            glMatrix.mat4.rotate(model, model, manualRotation.x, [1.0, 0.0, 0.0]);
            manualRotation.x = 0;
        }
        if(manualRotation.y !== 0) {
            glMatrix.mat4.rotate(model, model, manualRotation.y, [0.0, 1.0, 0.0]);
            manualRotation.y = 0;
        }
        if(manualRotation.z !== 0) {
            glMatrix.mat4.rotate(model, model, manualRotation.z, [0.0, 0.0, 1.0]);
            manualRotation.z = 0;
        }
        
        gl.uniformMatrix4fv(uModel, false, model);
        gl.uniformMatrix4fv(uView, false, view);
        gl.uniformMatrix4fv(uProjection, false, projection);
        var normal = glMatrix.mat3.create();
        glMatrix.mat3.normalFromMat4(normal, model);
        gl.uniformMatrix3fv(uNormal, false, normal);
        gl.clearColor(0.173, 0.373, 0.553, 1.0); // Warna biru lebih terang untuk background canvas
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.drawArrays(primitive, offset, count);
        requestAnimationFrame(render);
      }
      requestAnimationFrame(render);    
}