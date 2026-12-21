# CarePlus | Telugu + English training guide

## Project introduction

CarePlus oka frontend demo. Patient department select chesi, doctor ni choose chesi appointment book cheyyachu. Dashboard lo history search cheyyachu, filter cheyyachu, appointment cancel cheyyachu. Page refresh chesthe records clear avuthayi.

## Architecture

```text
main.ts → app.config.ts → App
                           ├─ Header
                           ├─ RouterOutlet
                           │   ├─ /home → Home
                           │   └─ /appointments → Appointments
                           │                       ├─ AppointmentSummary
                           │                       ├─ AppointmentForm
                           │                       └─ AppointmentList
                           │                            └─ AppointmentCard
                           └─ Footer
```

## Component communication

```text
Appointments ── @Input appointments ──→ Summary
Appointments ── @Input appointments ──→ List ── @Input appointment ──→ Card
Form ── @Output booked(details) ──→ Appointments
Card ── @Output cancel(id) ──→ List ── @Output cancel(id) ──→ Appointments
Appointments ── @ViewChild ──→ Form.resetAppointmentForm() / focusPatientName()
```

## File walkthrough and checks

Paths below start at src/app. Prathi component folder lo .ts file logic kosam, .html template kosam, .css local styling kosam. Source files open chesthe complete implementation chudachu.

| File or folder | Concept | Verify |
|---|---|---|
| models/appointment.ts | AppointmentDetails lo form fields untayi. Appointment extend chesi id and status add chestundi. | Status union lo Confirmed, Cancelled matrame allowed. |
| data/hospital-data.ts | Department ki doctors array attach chesam. | Five departments ki two doctors each check cheyyandi. |
| app.config.ts | provideRouter routes register chestundi. | Direct URL open cheyyandi. |
| app.routes.ts | Appointments lazy loading valla page open chesinappudu code load avuthundi. | /unknown nunchi /home ki redirect check cheyyandi. |
| ../styles.css | Shared theme and Bootstrap imports | Blue buttons, icons render avvali. |
| components/header/header.* | RouterLinkActive selected link ni highlight chestundi. | Mobile menu open chesi page marchandi. |
| components/footer/footer.* | Current year Date object nunchi vastundi. | Both pages lo footer chudandi. |
| app.ts, app.html, app.css | RouterOutlet content matrame change avuthundi. | Header and footer rendu routes lo undali. |
| pages/home/home.* | Router.navigate query parameter dwara department pampistundi. | Cardiology click chesi doctor list check cheyyandi. |
| components/appointment-form/appointment-form.* | NgForm validation and EventEmitter | Invalid email, 9-digit phone, 0 or 121 age, past date try cheyyandi. Submit disabled undali. |
| components/appointment-card/appointment-card.* | NgClass badge colour change chestundi. | Cancel ayyaka red badge and disabled button chudandi. |
| components/appointment-list/appointment-list.* | filter method rendu conditions check chestundi. | Uppercase search and different department try chesi Clear Filters click cheyyandi. |
| components/appointment-summary/appointment-summary.* | Getters current array nunchi counts calculate chestayi. | Cancel chesthe total same, confirmed taggali, cancelled peragali. |
| pages/appointments/appointments.* | Parent ID generate chesi new array assign chestundi. | Two visits book chesi IDs compare cheyyandi. Focus and Clear buttons try cheyyandi. |

## Four types of binding

1. Interpolation `{{ appointment.patientName }}` TS value ni HTML lo display chestundi.
2. Property binding `[disabled]="cancelled"` TS boolean ni button property ki assign chestundi.
3. Event binding `(click)="book()"` user click ni TS method ki pampistundi.
4. Two-way binding `[(ngModel)]="search"` input change ayithe variable update chestundi. TS lo search clear chesthe input kuda clear avuthundi.

## Template-driven forms

FormsModule import chesaka Angular form ni NgForm ga manage chestundi. `#booking="ngForm"` entire form reference. `#email="ngModel"` single control reference. Name attributes form controls ni register chestayi. Gender radio options okate logical control kabatti same name share chestayi.

Required, minlength, email, pattern, min and max rules HTML lo untayi. Field focus vadilaka touched true avuthundi. Appudu invalid unte message display chestam. Local calendar day use chesi date minimum set chestam. validDate getter impossible dates ni kuda reject chestundi. Submit method malli check chesi valid data matrame emit chestundi. resetForm() values tho paatu touched and submitted states kuda reset chestundi.

## Decorators

- @Input() parent data child lo receive cheyyadaniki. Child records ni direct ga change cheyyadu.
- @Output() custom event ni parent template ki expose chestundi.
- EventEmitter.emit(value) event tho payload pampistundi. Parent lo $event aa payload.
- @ViewChild child component or DOM element reference istundi. Parent form methods call chestundi. Form lopala ElementRef native input ni focus chestundi.

## 20 trainer questions

1. **Angular ante enti?** Component-based web application framework.
2. **Standalone component ante?** Dependencies ni component imports lo direct ga declare chestam.
3. **Selector purpose enti?** Parent HTML lo child component display cheyadaniki.
4. **RouterOutlet enti?** Active route component render ayye place.
5. **RouterLinkActive enduku?** Current page link ki CSS class apply cheyadaniki.
6. **Interface enduku?** Object ki required properties and types define cheyadaniki.
7. **Phone string enduku?** Starting zero preserve avuthundi.
8. **Union type enti?** Allowed values ni restrict chestundi.
9. **FormsModule enduku?** NgModel and NgForm directives kosam.
10. **NgModel enti?** Control value and component data connect chestundi.
11. **Touched vs dirty?** Blur ayithe touched. User value marchithe dirty.
12. **Email validation ela?** Angular email directive use chestam.
13. **Phone validation ela?** [0-9]{10} pattern exactly ten digits accept chestundi.
14. **Doctor list ela change avuthundi?** Selected department ni find chesi doctors read chestam and old selection clear chestam.
15. **@Input example enti?** Parent appointments array ni summary ki pampistundi.
16. **@Output example enti?** Card cancel ID ni list ki pampistundi.
17. **EventEmitter role enti?** emit() dwara event subscriber ki value pampistundi.
18. **@ViewChild use enti?** Parent child methods call cheyyagaladu.
19. **Immutable update enti?** map or spread use chesi new array assign cheyyadam.
20. **Refresh tarvata data enduku pothundi?** Array browser memory lo matrame untundi. Persistent storage ledu.

## Two-minute demonstration

**0–20 seconds** Good morning. Na project CarePlus Multi-Speciality Hospital Appointment Booking Application. Angular standalone components, Bootstrap 5 and template-driven forms use chesanu. Idi fictional data tho run ayye frontend demo.

**20–40 seconds** Home page lo five departments unnayi. Cardiology click chesthe appointments page open avuthundi. Ikkada cardiologists iddaru matrame kanipistaru. Department change chesthe old doctor selection clear avuthundi.

**40–65 seconds** Patient name type chesthe live preview chudachu. Wrong email and short phone enter chesi field vadilithe validation messages vastayi. Past date allow cheyyadu. Focus Patient Name and Clear Appointment Form buttons parent nunchi ViewChild use chesi form methods call chestayi.

**65–90 seconds** Ippudu valid fictional details fill chesi terms accept chestanu. Submit chesthe child EventEmitter dwara details parent ki pampistundi. Parent unique ID and Confirmed status add chestundi. Green badge, updated counts and reset form chudachu.

**90–110 seconds** Search lo patient name type chesi department filter apply chestanu. Clear Filters tho full list malli vastundi. Cancel confirm chesthe red badge vastundi. History lo card untundi, second cancellation disabled avuthundi.

**110–120 seconds** Ee project lo four binding types, Input, Output and ViewChild practical ga implement chesanu. Records temporary array lo untayi. Thank you.