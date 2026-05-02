# Guía de Pruebas - Ingeniería CI/CD

## 🧪 Testing Manual

### Test 1: Verificar que la app muestra el nombre del estudiante

**Local:**
1. Ejecutar `npm run dev` (backend) y `npm run client` (frontend)
2. Abrir http://localhost:3000
3. ✅ Debe mostrarse "Gusta Cortez" en la interfaz

**Azure:**
1. Abrir https://partialsoftware-axb9f3hshefxg5da.eastus-01.azurewebsites.net
2. ✅ Debe mostrarse "Gusta Cortez"

---

## 🔄 Test 2: Verificar despliegue automático

### Pasos:

1. **Hacer cambio en el código:**
   ```bash
   # Editar server.js - cambiar nombre del estudiante
   # Guardar cambios
   ```

2. **Push al repositorio:**
   ```bash
   git add .
   git commit -m "Test: Actualizar nombre del estudiante"
   git push origin main
   ```

3. **Verificar despliegue:**
   - Ve a https://github.com/GustaCortez/Ingenieriaci-cd/actions
   - Observa el workflow ejecutándose
   - Espera a que termine (3-5 minutos)

4. **Verificar cambios en producción:**
   - Accede a https://partialsoftware-axb9f3hshefxg5da.eastus-01.azurewebsites.net
   - ✅ Debería mostrar los cambios

---

## 📊 Test 3: Verificar API

### Endpoint: GET /api/estudiante

```bash
curl -X GET "https://partialsoftware-axb9f3hshefxg5da.eastus-01.azurewebsites.net/api/estudiante" \
  -H "Content-Type: application/json"
```

**Respuesta esperada:**
```json
{
  "success": true,
  "data": {
    "nombre": "Gusta Cortez",
    "carrera": "Ingeniería de Software",
    "universidad": "Universidad de Software",
    "id": "EST-001",
    "email": "gusta.cortez@universidad.com"
  },
  "timestamp": "2026-05-02T10:30:00.000Z"
}
```

---

## 🔌 Test 4: Verificar Health Check

```bash
curl -X GET "https://partialsoftware-axb9f3hshefxg5da.eastus-01.azurewebsites.net/api/health"
```

**Respuesta esperada:**
```json
{
  "status": "OK",
  "message": "Servidor funcionando correctamente",
  "timestamp": "2026-05-02T10:30:00.000Z",
  "estudiante": "Gusta Cortez"
}
```

---

## 🌐 Test 5: Verificar interfaz responsiva

### Desktop:
- Abrir en navegador completo
- ✅ Debe verse bien en pantalla completa

### Mobile:
- Abrir DevTools (F12)
- Cambiar a vista móvil (Ctrl+Shift+M)
- ✅ Debe adaptarse correctamente

---

## 📋 Test 6: Actualizar datos

### Pasos:

1. Abrir https://partialsoftware-axb9f3hshefxg5da.eastus-01.azurewebsites.net
2. Ver estado de conexión: "conectado"
3. Hacer clic en "🔄 Actualizar datos"
4. ✅ Los datos deben actualizarse

---

## 🔍 Test 7: Verificar logs de GitHub Actions

### Ver detalles del despliegue:

1. Ve a: https://github.com/GustaCortez/Ingenieriaci-cd/actions
2. Selecciona el último push
3. Verifica cada paso:
   - ✅ Checkout del código
   - ✅ Setup Node.js
   - ✅ Instalar dependencias
   - ✅ Build React
   - ✅ Deploy en Azure
   - ✅ Verificación

---

## 📈 Test 8: Validar performance

```bash
# Medir tiempo de respuesta de la API
time curl -X GET "https://partialsoftware-axb9f3hshefxg5da.eastus-01.azurewebsites.net/api/estudiante"

# Resultado esperado: < 500ms
```

---

## ✅ Checklist de Validación

- [ ] Nombre del estudiante mostrado en interfaz
- [ ] API retorna datos correctamente
- [ ] Health check funciona
- [ ] Despliegue automático con cada push
- [ ] Cambios aparecen en producción después de push
- [ ] Interfaz responsiva en móvil
- [ ] Botón de actualizar funciona
- [ ] Estado de conexión se muestra
- [ ] Logs de GitHub Actions disponibles
- [ ] URL pública accesible

---

## 🐛 Debug

### Ver logs locales:

```bash
# Backend
npm run dev
# Ver console.log en terminal

# Frontend
npm run client
# Ver console.log en DevTools del navegador
```

### Ver logs en Azure:

1. Azure Portal → App Service → partialsoftware
2. Monitoring → Log stream
3. Ver logs en tiempo real

### Ver logs de GitHub Actions:

```
https://github.com/GustaCortez/Ingenieriaci-cd/actions/<run-id>
```

---

**Última actualización:** Mayo 2, 2026
