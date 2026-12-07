# Portfolio update guide (bina code chhue)

Live site: https://sujeet10.github.io/portfolio/

Website ka saara text **ek file** mein hai: `public/content.json`.
Resume PDF bhi `public/` folder mein hai. Dono GitHub website pe hi badal sakte hain.
Save (commit) karte hi GitHub Actions site ko apne aap dobara banata hai (1–2 minute).

---

## 1. Naya Resume / CV lagana

**Tarika A – bas PDF upload kijiye (koi bhi naam)**
1. https://github.com/sujeet10/portfolio/tree/main/public kholiye.
2. Upar **Add file → Upload files** dabaiye.
3. Apna naya CV (PDF) upload kijiye. Naam kuch bhi ho sakta hai.
4. Neeche **Commit changes** dabaiye.
5. 1–2 minute baad website ke saare Resume / Download resume buttons naya CV kholenge.

`public/` mein jo PDF **sabse baad mein upload** hui, wahi CV maani jati hai (deploy ke waqt
`scripts/pick-latest-resume.mjs` ise apne aap chunta hai). Purani PDF hatana zaroori nahi.
Purana CV wapas lagana ho to wahi purani file dobara upload kar dijiye.

**Tarika B – Google Drive link**
1. Google Drive pe CV upload karke "Anyone with the link → Viewer" share kijiye, link copy kijiye.
2. `public/content.json` kholiye (step 2 dekhiye) aur `"resume"` ki value mein woh link daal dijiye:
   `"resume": "https://drive.google.com/file/d/....../view"`
3. Jab tak yahan link hai, upload ki hui PDF nahi, Drive wala CV hi dikhega.
   Aage se CV badalna ho to Drive pe hi file replace kijiye (Manage versions).

---

## 1b. Profile photo lagana / badalna

1. Apni photo (JPG) ka naam rakhiye: `profile.jpg` (square photo sabse achhi lagti hai, jaise 600×600).
2. https://github.com/sujeet10/portfolio/tree/main/public kholiye → **Add file → Upload files**.
3. `profile.jpg` upload karke **Commit changes** dabaiye.
4. 2 minute baad photo Hero aur About dono jagah dikhegi. Jab tak photo nahi hai, "SK" wala gola dikhta hai.

PNG photo ho to `content.json` mein `"photo": "profile.jpg"` ko `"photo": "profile.png"` kar dijiye.

---

## 2. Text badalna (experience, projects, skills, certifications …)

1. https://github.com/sujeet10/portfolio/blob/main/public/content.json kholiye.
2. Upar right mein ✏️ (pencil / Edit) dabaiye.
3. Jo text badalna hai, badaliye. Sirf **double quotes ke andar** ka text badaliye.
4. **Commit changes** dabaiye. 1–2 minute baad site update ho jayegi.

| Kya badalna hai | content.json mein kahan |
|---|---|
| Naam, title, email, phone, LinkedIn, Trailhead, resume | `"profile"` |
| Hero mein badalta hua title | `"profile" → "typedRoles"` |
| 4 / 5x / 10+ wale boxes | `"stats"` |
| Rangeen cloud cards (Sales Cloud, Data Cloud, FSL …) | `"expertise"` |
| About ke paragraph | `"about"` |
| Naukri (company, dates, points) | `"experience"` |
| Certifications | `"certifications"` |
| Projects | `"projects"` |
| Skills | `"skillGroups"` |

**Rang (color)** ke liye ye naam chalte hain: `blue`, `purple`, `pink`, `teal`, `orange`, `red`, `indigo`, `amber`, `green`.

### Naya item jodna (example: naya certification)
`"certifications"` list mein aakhri item ke baad **comma** lagakar naya item daaliye:
```json
{ "name": "Data Cloud Consultant", "issuer": "Salesforce", "color": "teal" }
```

### Naya project jodna
```json
{
  "title": "Project ka naam",
  "subtitle": "Ek line mein kya tha",
  "color": "purple",
  "categories": ["Agentforce", "Data Cloud"],
  "description": "2–3 line mein project.",
  "highlights": ["Result 1", "Result 2"],
  "tech": ["Apex", "LWC", "Agentforce"]
}
```
`categories` mein wahi naam daaliye jo `"projectFilters"` mein hain, tabhi filter button pe dikhega.

---

## 3. Contact form ke message seedha Gmail mein (Web3Forms)

Bina key ke "Send message" visitor ke liye Gmail (browser) kholta hai, aur visitor ko wahan Send dabana padta hai.
Message seedha aapke inbox mein chahiye to:
1. https://web3forms.com kholiye → apna email daal ke **Create Access Key** dabaiye.
2. Gmail mein aayi **Access Key** copy kijiye.
3. `public/content.json` mein `"formAccessKey": ""` ke quotes ke andar key paste kijiye:
   `"formAccessKey": "a1b2c3d4-...."` → **Commit changes**.
4. 2 minute baad form khud test kijiye: "Message sent ✓" dikhega aur Gmail mein email aayega
   (pehli baar Spam folder bhi dekh lijiye).

---

## 4. Galti ho jaye to

- Site pe **"The page content could not be loaded"** dikhe to `content.json` mein koi comma ya quote chhoot gaya hai.
  File ka text https://jsonlint.com pe paste karke check kijiye, woh line number bata dega.
- Purana version wapas chahiye: GitHub pe file kholiye → **History** → purana version kholiye → uska text copy karke wapas daal dijiye.
- Badlav na dikhe: browser mein `Ctrl + Shift + R` (hard refresh) dabaiye.
