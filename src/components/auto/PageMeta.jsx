import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://dastauto.com";

const pages = {
  "/": ["Автобояджийски и Детайлинг Услуги DastAuto гр.Бургас кв. 5-ти км", "Премиум автобоядисване, тенекеджийски ремонт и детайлинг услуги. Галерия преди/след, онлайн запитване и професионална оценка."],
  "/uslugi": ["Услуги – автобоядисване, PDR и детайлинг | DastAuto Бургас", "Цялостно и частично боядисване, PDR изправяне без боядисване, полиране, керамично покритие и детайлинг в DastAuto, Бургас."],
  "/galeriya": ["Галерия преди и след | DastAuto Бургас", "Снимки преди и след от проекти на DastAuto: боядисване, ремонт след ПТП, керамично покритие и вътрешен детайлинг."],
  "/za-nas": ["За нас | DastAuto Бургас", "Запознайте се с DastAuto: опит, оборудване, отзиви от клиенти и отговори на често задавани въпроси."],
  "/kontakti": ["Контакти и безплатна оценка | DastAuto Бургас", "Свържете се с DastAuto в Бургас: телефон, карта и онлайн запитване със снимки за предварителна оценка."],
};

export default function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const page = pages[path];
    if (!page) return;

    const [title, description] = page;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = SITE + path;
  }, [pathname]);

  return null;
}
