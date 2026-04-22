import { useState, useEffect } from "react";
import { CATEGORIES } from "../../data/mockData";
import styles from "./TransactionForm.module.css";

const today = () => new Date().toISOString().split("T")[0];

export default function TransactionForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    description: "",
    amount: "",
    type: "expense",
    category: "food",
    date: today(),
    note: "",
    ...initialData,
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    // reset category when type changes if category doesn't match
    const cats = CATEGORIES.filter((c) => c.type === form.type);
    if (!cats.find((c) => c.id === form.category)) {
      setForm((f) => ({ ...f, category: cats[0]?.id || "" }));
    }
  }, [form.type]);

  function validate(field, value) {
    switch (field) {
      case "description":
        if (!value || value.trim().length < 2) return "Description must be at least 2 characters";
        if (value.length > 100) return "Description must be under 100 characters";
        return "";
      case "amount": {
        const num = parseFloat(value);
        if (!value || isNaN(num) || num <= 0) return "Amount must be greater than 0";
        if (num > 1000000) return "Amount must be under \u20B910,00,000";
        return "";
      }
      case "date":
        if (!value) return "Date is required";
        if (value > today()) return "Date cannot be in the future";
        return "";
      case "note":
        if (value && value.length > 200) return "Note must be under 200 characters";
        return "";
      default:
        return "";
    }
  }

  function handleBlur(field) {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validate(field, form[field]) }));
  }

  function handleChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (touched[field]) {
      setErrors((e) => ({ ...e, [field]: validate(field, value) }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    ["description", "amount", "date", "note"].forEach((field) => {
      newErrors[field] = validate(field, form[field]);
    });
    setErrors(newErrors);
    setTouched({ description: true, amount: true, date: true, note: true });

    if (Object.values(newErrors).some(Boolean)) return;

    onSubmit({
      ...form,
      amount: parseFloat(form.amount),
      description: form.description.trim(),
      note: form.note.trim(),
    });
  }

  const filteredCategories = CATEGORIES.filter((c) => c.type === form.type);

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label className={styles.label}>Description *</label>
        <input
          className={`${styles.input} ${errors.description && touched.description ? styles.inputError : ""}`}
          type="text"
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
          onBlur={() => handleBlur("description")}
          placeholder="e.g., Grocery shopping"
        />
        {errors.description && touched.description && (
          <span className={styles.error}>{errors.description}</span>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Amount (\u20B9) *</label>
        <input
          className={`${styles.input} ${errors.amount && touched.amount ? styles.inputError : ""}`}
          type="number"
          min="1"
          step="any"
          value={form.amount}
          onChange={(e) => handleChange("amount", e.target.value)}
          onBlur={() => handleBlur("amount")}
          placeholder="e.g., 2500"
        />
        {errors.amount && touched.amount && (
          <span className={styles.error}>{errors.amount}</span>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Type</label>
        <div className={styles.radioGroup}>
          <label className={`${styles.radio} ${form.type === "expense" ? styles.radioActive : ""}`}>
            <input
              type="radio"
              name="type"
              value="expense"
              checked={form.type === "expense"}
              onChange={(e) => handleChange("type", e.target.value)}
            />
            Expense
          </label>
          <label className={`${styles.radio} ${form.type === "income" ? styles.radioActive : ""}`}>
            <input
              type="radio"
              name="type"
              value="income"
              checked={form.type === "income"}
              onChange={(e) => handleChange("type", e.target.value)}
            />
            Income
          </label>
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Category</label>
        <select
          className={styles.select}
          value={form.category}
          onChange={(e) => handleChange("category", e.target.value)}
        >
          {filteredCategories.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Date *</label>
        <input
          className={`${styles.input} ${errors.date && touched.date ? styles.inputError : ""}`}
          type="date"
          max={today()}
          value={form.date}
          onChange={(e) => handleChange("date", e.target.value)}
          onBlur={() => handleBlur("date")}
        />
        {errors.date && touched.date && (
          <span className={styles.error}>{errors.date}</span>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Note</label>
        <textarea
          className={`${styles.textarea} ${errors.note && touched.note ? styles.inputError : ""}`}
          value={form.note}
          onChange={(e) => handleChange("note", e.target.value)}
          onBlur={() => handleBlur("note")}
          placeholder="Optional note..."
          rows={2}
        />
        {errors.note && touched.note && (
          <span className={styles.error}>{errors.note}</span>
        )}
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.cancelBtn} onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className={styles.submitBtn}>
          {initialData ? "Update" : "Add"} Transaction
        </button>
      </div>
    </form>
  );
}
