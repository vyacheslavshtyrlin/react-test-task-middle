import { useEffect, useRef, useState } from "react";
import { useCart, PROMO_CODE, DISCOUNT_PERCENT } from "../../entities/cart";

export default function ApplyPromoCode() {
  const { promo, applyPromo, removePromo } = useCart();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState(false);
  const inputRef = useRef(null);
  const removeButtonRef = useRef(null);
  const previousPromo = useRef(promo);

  useEffect(() => {
    if (previousPromo.current !== promo) {
      const target = promo ? removeButtonRef.current : inputRef.current;

      target?.focus();
      previousPromo.current = promo;
    }
  }, [promo]);

  function submit(event) {
    event.preventDefault();
    if (!applyPromo(value)) {
      setError("Промокод не найден. Проверьте написание.");
      inputRef.current?.focus();

      return;
    }
    setError("");
    setValue("");
  }

  if (!PROMO_CODE) {
    return null;
  }

  return (
    <div className="promo-section">
      {promo ? (
        <div className="applied-promo">
          <span>
            {promo} <span className="muted">−{DISCOUNT_PERCENT}%</span>
          </span>
          <button
            ref={removeButtonRef}
            className="text-button"
            onClick={() => {
              removePromo();
              setError("");
              setExpanded(true);
            }}
          >
            Убрать
          </button>
        </div>
      ) : (
        <>
          <button
            type="button"
            className="promo-toggle"
            aria-expanded={expanded}
            aria-controls="promo-panel"
            onClick={() => {
              setExpanded((previous) => !previous);
              setError("");
            }}
          >
            Есть промокод?{" "}
            <span aria-hidden="true">{expanded ? "−" : "+"}</span>
          </button>
          <form id="promo-panel" hidden={!expanded} onSubmit={submit}>
            <label className="sr-only" htmlFor="promo-code">
              Промокод
            </label>
            <div className="promo-input">
              <input
                ref={inputRef}
                id="promo-code"
                name="promo"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  setError("");
                }}
                placeholder="Введите код…"
                aria-invalid={!!error}
                aria-describedby={error ? "promo-error" : "promo-hint"}
              />
              <button type="submit" disabled={!value.trim()}>
                Применить
              </button>
            </div>
            <p className="field-hint" id="promo-hint">
              Для знакомства: {PROMO_CODE} даёт скидку {DISCOUNT_PERCENT}%.
            </p>
          </form>
        </>
      )}
      {error && (
        <p className="form-error" id="promo-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
