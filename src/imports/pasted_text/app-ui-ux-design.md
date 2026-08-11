Design a complete mobile UI/UX for a personal finance management app called **[APP NAME]**, primarily designed for users in Argentina.

The app replaces personal finance Excel spreadsheets with a simple, modern and visual mobile experience.

The main goal is to let users quickly understand:

* How much money they earned.
* How much they spent.
* Where their money went.
* How much money they have available.
* How much they should save.
* Whether they are respecting their monthly budget.
* How their finances evolve month by month and year by year.

The application is offline-first and stores financial information locally.

Do NOT design login, registration, email verification or onboarding based on creating an online account.

However, the app can optionally be protected with:

* Face ID
* Fingerprint
* PIN
* Unlock pattern

---

# DESIGN STYLE

Create a modern fintech-style mobile interface.

The visual style should feel:

* Modern
* Minimal
* Premium
* Clean
* Friendly
* Simple
* Financial but not corporate
* Easy to understand at a glance

Avoid making the app look like:

* A banking application
* An Excel spreadsheet
* An accounting system
* A cryptocurrency application
* An enterprise dashboard

It should feel like a personal money companion.

Use:

* Rounded cards
* Clear typography
* Large financial numbers
* Simple icons
* Subtle shadows
* Comfortable spacing
* Clear visual hierarchy
* Modern charts
* Bottom navigation
* Floating action button for quickly adding transactions

Support both:

LIGHT MODE

and

DARK MODE.

Use Argentine pesos as the primary currency.

Example:

$1.250.000

Use Spanish labels throughout the interface.

---

# MAIN NAVIGATION

Create a bottom navigation bar with:

Inicio

Movimientos

Reportes

Ahorro

Configuración

Add a prominent central or floating "+" button for quickly creating a transaction.

---

# SCREEN 1 — APP LOCK

Create an optional security screen.

Display:

App logo

"Bienvenido"

"Desbloqueá para continuar"

Primary action:

"Desbloquear con Face ID"

Alternative:

"Usar PIN"

Also support fingerprint or unlock pattern depending on the device.

Keep this screen extremely minimal.

---

# SCREEN 2 — HOME / DASHBOARD

This is the most important screen.

Header:

"Hola 👋"

"Agosto 2026"

Show a large main card:

BALANCE DISPONIBLE

$850.000

Below:

Ingresos
$2.500.000

Gastos
$1.650.000

Show the percentage difference compared with last month.

Example:

"Gastaste 8% menos que en julio"

---

Show another card:

AHORRO DEL MES

Objetivo:
$500.000

Ahorrado:
$420.000

84%

Use a progress bar or circular progress indicator.

---

Show:

PRESUPUESTO MENSUAL

Gastado

$1.650.000

Presupuesto

$2.000.000

Disponible

$350.000

82% utilizado

---

Show:

GASTOS POR CATEGORÍA

Use a donut chart.

Example:

Alquiler 30%

Supermercado 18%

Salidas 15%

Servicios 12%

Transporte 10%

Otros 15%

---

Show:

ÚLTIMOS MOVIMIENTOS

Example:

🛒 Coto
Supermercado
Hoy
-$45.300

🏋️ SportClub
Gimnasio
Ayer
-$40.000

💰 Sueldo
Ingresos
01 Ago
+$2.500.000

Add:

"Ver todos"

---

# SCREEN 3 — QUICK ADD

When pressing the "+" button open a bottom sheet.

Title:

"¿Qué querés registrar?"

Large options:

💸 Gasto

💰 Ingreso

🔄 Transferencia

🎤 Usar voz

Also show:

"Gastos frecuentes"

Examples:

🏋️ Gimnasio

🛒 Supermercado

🏠 Alquiler

🚗 Combustible

The goal is to make adding a transaction extremely fast.

---

# SCREEN 4 — ADD EXPENSE

Create a very simple expense creation screen.

Large amount input:

$ 0

Below:

Categoría

Cuenta

Fecha

Descripción

Notes optionally hidden under:

"Agregar detalles"

Example:

Monto

$45.300

Categoría

🛒 Supermercado

Cuenta

Mercado Pago

Fecha

Hoy

Descripción

Compra semanal

Primary button:

"Guardar gasto"

The entire process should ideally take less than 10 seconds.

---

# SCREEN 5 — ADD INCOME

Similar to Add Expense.

Large amount input.

Fields:

Monto

Categoría

Cuenta

Fecha

Descripción

Example:

$2.500.000

Categoría:
Sueldo

Cuenta:
Banco

Button:

"Guardar ingreso"

---

# SCREEN 6 — VOICE TRANSACTION

Create a voice-first transaction screen.

Large microphone button.

Text:

"Decime qué gastaste"

Example underneath:

"Gasté 25 mil pesos en supermercado con Mercado Pago"

When voice recognition finishes show:

"Entendí esto"

Gasto

$25.000

Supermercado

Mercado Pago

Today

Buttons:

"Confirmar"

"Editar"

"Intentar nuevamente"

---

# SCREEN 7 — TRANSACTIONS

Create a transaction history.

Header:

"Movimientos"

Show current month:

Agosto 2026

Summary:

Ingresos

$2.500.000

Gastos

$1.650.000

Search bar:

"Buscar movimientos"

Filter button.

Group transactions by date.

HOY

Coto
-$45.300

YPF
-$30.000

AYER

SportClub
-$40.000

Netflix
-$12.500

Use green for income and the design system's expense color for expenses.

---

# SCREEN 8 — TRANSACTION FILTERS

Create a bottom sheet with filters:

Tipo

Todos
Gastos
Ingresos

Fecha

Hoy
Semana
Mes
Año
Personalizado

Categoría

Cuenta

Amount range

Buttons:

"Aplicar filtros"

"Limpiar"

---

# SCREEN 9 — TRANSACTION DETAIL

Show:

Coto

-$45.300

Supermercado

Mercado Pago

10 agosto 2026

Description:

"Compra semanal"

Actions:

Editar

Duplicar

Eliminar

---

# SCREEN 10 — REPORTS

Title:

"Reportes"

Period selector:

Mes

Año

Custom

Show:

Ingresos

Gastos

Ahorro

Balance

Then:

"¿En qué gastaste?"

Donut chart by category.

Then:

"Evolución de gastos"

Line/bar chart showing monthly expenses.

Then:

"Ingresos vs gastos"

Bar chart.

---

# SCREEN 11 — MONTH COMPARISON

Create a comparison screen.

Title:

"Comparación mensual"

Example:

JULIO

$1.520.000 gastos

AGOSTO

$1.650.000 gastos

+8.5%

Show category differences:

Supermercado

Julio $280.000

Agosto $320.000

+14%

Salidas

Julio $200.000

Agosto $150.000

-25%

Use clear visual indicators.

---

# SCREEN 12 — SAVINGS

Title:

"Ahorro"

Main card:

AHORRO ESTE MES

$420.000

Objetivo

$500.000

84%

Show:

"Te faltan $80.000 para alcanzar tu objetivo"

Then show savings goals.

Example:

✈️ Viaje

$900.000 / $3.000.000

30%

December 2027

💻 Nueva computadora

$700.000 / $1.500.000

47%

Add button:

"+ Nuevo objetivo"

---

# SCREEN 13 — SAVINGS GOAL

Title:

"Viaje"

Goal:

$3.000.000

Saved:

$900.000

Remaining:

$2.100.000

Progress:

30%

Target date:

Diciembre 2027

Show a progress chart.

Actions:

"Agregar ahorro"

"Editar objetivo"

---

# SCREEN 14 — BUDGETS

Title:

"Presupuestos"

Show monthly category budgets.

Example:

🛒 Supermercado

$210.000 / $300.000

70%

🍺 Salidas

$130.000 / $150.000

87%

🚗 Transporte

$70.000 / $120.000

58%

Use progress bars.

Highlight categories approaching their limit.

---

# SCREEN 15 — ACCOUNTS

Title:

"Mis cuentas"

Cards:

Mercado Pago

$350.000

Banco

$1.200.000

Efectivo

$80.000

Visa

-$320.000

Allow adding accounts.

Button:

"+ Agregar cuenta"

---

# SCREEN 16 — CATEGORIES

Title:

"Categorías"

Show customizable categories.

Examples:

🏠 Alquiler

🛒 Supermercado

🏋️ Gimnasio

💡 Servicios

🍺 Salidas

🚗 Transporte

🍔 Delivery

❤️ Salud

💻 Tecnología

Allow:

Add category

Edit category

Choose icon

Choose color

Create subcategory

---

# SCREEN 17 — RECURRING EXPENSES

Title:

"Gastos recurrentes"

Show:

PRÓXIMOS

🏠 Alquiler

$450.000

10 Ago

🏋️ Gimnasio

$40.000

15 Ago

🌐 Internet

$35.000

20 Ago

Allow marking each one as paid.

---

# SCREEN 18 — IMPORT TRANSACTIONS

Title:

"Importar movimientos"

Text:

"Importá movimientos desde tus billeteras, bancos o tarjetas"

Options:

📄 Importar PDF

📊 Importar CSV

📁 Importar archivo

Show sources:

Mercado Pago

Banco

Tarjeta

Otro

---

# SCREEN 19 — IMPORT PREVIEW

After importing show:

"Encontramos 43 movimientos"

Summary:

38 nuevos

3 posibles duplicados

2 necesitan revisión

Show transaction list.

Each transaction should have:

checkbox

date

description

amount

suggested category

Allow editing categories before importing.

Primary action:

"Importar 38 movimientos"

---

# SCREEN 20 — ANNUAL REPORT

Title:

"Tu 2026"

Create a visually attractive annual financial summary.

Show:

TOTAL INGRESOS

$30.000.000

TOTAL GASTOS

$21.500.000

TOTAL AHORRADO

$6.000.000

BALANCE

+$2.500.000

Then show:

"Tu mes más caro"

"Tu mejor mes"

"Tu categoría principal"

"Tu gasto promedio mensual"

"Cuánto ahorraste"

Show a chart:

January → December

End with:

"Así se movió tu plata en 2026"

Make this screen visually engaging and shareable.

---

# SCREEN 21 — SETTINGS

Title:

"Configuración"

Sections:

GENERAL

Moneda

Primer día del mes

Tema

FINANZAS

Categorías

Cuentas

Presupuestos

Porcentaje de ahorro

Reglas automáticas

DATOS

Importar

Exportar

Backup

SEGURIDAD

Bloqueo de aplicación

Face ID / Huella

PIN

Patrón

Tiempo de bloqueo

---

# SCREEN 22 — SECURITY

Title:

"Seguridad"

Options:

🔒 Bloqueo de aplicación

Enabled

👤 Face ID

Enabled

🔢 PIN

Configured

🔵 Patrón

Not configured

⏱ Bloquear automáticamente

Después de 5 minutos

Button:

"Bloquear ahora"

---

# USER EXPERIENCE PRINCIPLES

The user should understand their financial situation within 5 seconds of opening the app.

Adding an expense should take less than 10 seconds.

The most important information is:

1. Available money
2. Expenses this month
3. Income this month
4. Savings
5. Remaining budget

Do not overload screens with financial metrics.

Use progressive disclosure for advanced information.

Prioritize one-handed mobile usage.

Use bottom sheets for quick actions.

Make financial numbers large and easy to scan.

Use icons to quickly identify categories.

Use subtle animations for:

* saving transactions
* reaching savings goals
* budget progress
* changing months

---

# IMPORTANT

Generate a consistent complete mobile design system, not isolated unrelated screens.

All screens must share:

* typography
* spacing
* colors
* cards
* buttons
* navigation
* icons
* chart styles
* form elements

Design the screens as part of the SAME application.

Create realistic mobile screens using Spanish text and Argentine peso amounts.

The final result should look polished enough to be used as the UI/UX reference for implementing the application in React Native.
