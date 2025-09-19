declare module "jalaali-js" {
  export interface JalaaliDate {
    jy: number;
    jm: number;
    jd: number;
  }

  export interface GregorianDate {
    gy: number;
    gm: number;
    gd: number;
  }

  export interface JalCalResult {
    leap: number;
    gy: number;
    march: number;
  }

  export interface WeekDayJalaali {
    jy: number;
    jm: number;
    jd: number;
  }

  export interface JalaaliWeek {
    saturday: WeekDayJalaali;
    sunday: WeekDayJalaali;
    monday: WeekDayJalaali;
    tuesday: WeekDayJalaali;
    wednesday: WeekDayJalaali;
    thursday: WeekDayJalaali;
    friday: WeekDayJalaali;
  }

  // تبدیل میلادی به جلالی
  export function toJalaali(date: Date): JalaaliDate;
  export function toJalaali(gy: number, gm: number, gd: number): JalaaliDate;

  // تبدیل جلالی به میلادی
  export function toGregorian(jy: number, jm: number, jd: number): GregorianDate;

  // تعداد روزهای ماه جلالی
  export function jalaaliMonthLength(jy: number, jm: number): number;

  // بررسی اعتبار تاریخ جلالی
  export function isValidJalaaliDate(jy: number, jm: number, jd: number): boolean;

  // بررسی سال کبیسه جلالی
  export function isLeapJalaaliYear(jy: number): boolean;

  // محاسبات داخلی سال جلالی
  export function jalCal(jy: number): JalCalResult;

  // تبدیل تاریخ جلالی به عدد روز ژولیان
  export function j2d(jy: number, jm: number, jd: number): number;

  // تبدیل عدد روز ژولیان به تاریخ جلالی
  export function d2j(jdn: number): JalaaliDate;

  // تبدیل تاریخ میلادی به عدد روز ژولیان
  export function g2d(gy: number, gm: number, gd: number): number;

  // تبدیل عدد روز ژولیان به تاریخ میلادی
  export function d2g(jdn: number): GregorianDate;

  // تبدیل تاریخ جلالی به شیء JS Date
  export function jalaaliToDateObject(jy: number, jm: number, jd: number): Date;

  // گرفتن تاریخ شنبه و جمعه هفته
  export function jalaaliWeek(jy: number, jm: number, jd: number): JalaaliWeek;
}
