# 🏢 Employee Management System - Angular

Original HTML/CSS/JS project ko Angular mein convert kiya gaya hai.

---

## 📁 Project Structure (File Structure)

```
employee-management/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── employee-form/          ← Form wala component
│   │   │   │   ├── employee-form.component.ts   (Logic)
│   │   │   │   ├── employee-form.component.html (Design)
│   │   │   │   └── employee-form.component.css  (Style)
│   │   │   │
│   │   │   └── employee-list/          ← Table wala component
│   │   │       ├── employee-list.component.ts
│   │   │       ├── employee-list.component.html
│   │   │       └── employee-list.component.css
│   │   │
│   │   ├── models/
│   │   │   └── employee.model.ts       ← Employee ka blueprint (Interface)
│   │   │
│   │   ├── services/
│   │   │   └── employee.service.ts     ← Data ka kaam (Save/Load/Delete)
│   │   │
│   │   └── app.component.ts            ← Root component
│   │
│   ├── index.html                      ← Main HTML file
│   ├── main.ts                         ← Angular start hota hai yahan se
│   └── styles.css                      ← Global CSS
│
├── angular.json                        ← Angular configuration
├── package.json                        ← Project dependencies
└── tsconfig.json                       ← TypeScript configuration
```

---

## 🚀 Project Kaise Run Karein (Step by Step)

### Step 1: Node.js Install Karein
- https://nodejs.org par jao
- LTS version download karo aur install karo
- Check karo: `node --version` (terminal mein)

### Step 2: Angular CLI Install Karein
```bash
npm install -g @angular/cli
```

### Step 3: Project ka folder open karo terminal mein
```bash
cd employee-management
```

### Step 4: Dependencies install karo
```bash
npm install
```
*(Pehli baar thoda time lagega - Internet se packages download hogi)*

### Step 5: Project Run Karo
```bash
ng serve
```

### Step 6: Browser mein open karo
```
http://localhost:4200
```

---

## 📤 GitHub Pe Push Kaise Karein

### Step 1: Git Install Karein
- https://git-scm.com/downloads se Git download karo
- Install karo

### Step 2: GitHub Account banao
- https://github.com par account banao

### Step 3: New Repository banao GitHub par
- GitHub par login karo
- "+" button → "New repository"
- Repository name: `employee-management`
- "Create repository" click karo

### Step 4: Terminal mein ye commands chalao

```bash
# Apne project folder mein jao
cd employee-management

# Git initialize karo
git init

# Saari files add karo
git add .

# Pehla commit karo
git commit -m "Angular Employee Management System"

# Main branch set karo
git branch -M main

# GitHub se connect karo (apna username daalo)
git remote add origin https://github.com/TUMHARA_USERNAME/employee-management.git

# Push karo
git push -u origin main
```

**Note:** `TUMHARA_USERNAME` ki jagah apna GitHub username daalo

---

## 🔑 Angular Concepts Jo Yahan Use Hue Hain

| Concept | Kya Karta Hai | Kahan Use Kiya |
|---------|--------------|----------------|
| `[(ngModel)]` | Form field aur variable sync karta hai | employee-form.html |
| `*ngFor` | List loop karta hai | employee-list.html |
| `*ngIf` | Condition se show/hide | employee-list.html |
| `@Input()` | Parent se child ko data deta hai | employee-list.component.ts |
| `@Output()` | Child se parent ko event bhejta hai | employee-list.component.ts |
| `Service` | Data ka kaam sambhalta hai | employee.service.ts |
| `Interface` | Data ka structure define karta hai | employee.model.ts |

---

## ✅ Features (Same as Original)
- ✔ Employee add karna
- ✔ Employee edit karna  
- ✔ Employee delete karna
- ✔ LocalStorage mein data save (page refresh pe bhi data rahega)
- ✔ Form validation
- ✔ Same design (Bootstrap + purple gradient)
