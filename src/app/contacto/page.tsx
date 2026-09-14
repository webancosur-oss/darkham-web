"use client";

import {
  FormEvent,
  useEffect,
  useState,
} from "react";

import {
  ArrowUpRight,
  CheckCircle,
  X,
} from "lucide-react";

import styles from "./page.module.css";

const interests = [
  "Desarrollar un proyecto",
  "Diseño y arquitectura",
  "Consultoría arquitectónica",
  "Otro",
];

const whatsappNumber = "51966253873";

type FormData = {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

type FormErrors = Partial<
  Record<keyof FormData, string>
>;

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  interest: "",
  message: "",
};

export default function ContactoPage() {
  const [form, setForm] =
    useState<FormData>(initialForm);

  const [errors, setErrors] =
    useState<FormErrors>({});

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [toast, setToast] = useState({
    visible: false,
    type: "success" as "success" | "error",
    message: "",
  });

  useEffect(() => {
    if (!toast.visible) return;

    const timer = window.setTimeout(() => {
      setToast((current) => ({
        ...current,
        visible: false,
      }));
    }, 6500);

    return () => {
      window.clearTimeout(timer);
    };
  }, [toast.visible]);

  const showToast = (
    message: string,
    type: "success" | "error",
  ) => {
    setToast({
      visible: true,
      type,
      message,
    });
  };

  const closeToast = () => {
    setToast((current) => ({
      ...current,
      visible: false,
    }));
  };

  const updateField = (
    field: keyof FormData,
    value: string,
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const next = {
        ...current,
      };

      delete next[field];

      return next;
    });
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const message = form.message.trim();

    if (!name) {
      newErrors.name =
        "Ingresa tu nombre.";
    } else if (name.length < 2) {
      newErrors.name =
        "Ingresa un nombre válido.";
    }

    if (!email) {
      newErrors.email =
        "Ingresa tu correo electrónico.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email =
        "Ingresa un correo electrónico válido.";
    }

    if (phone) {
      const phoneDigits =
        phone.replace(/\D/g, "");

      if (
        phoneDigits.length < 7 ||
        phoneDigits.length > 15
      ) {
        newErrors.phone =
          "Ingresa un teléfono válido.";
      }
    }

    if (!form.interest) {
      newErrors.interest =
        "Selecciona una opción.";
    }

    if (!message) {
      newErrors.message =
        "Cuéntanos sobre tu proyecto.";
    } else if (message.length < 10) {
      newErrors.message =
        "Cuéntanos un poco más sobre tu proyecto.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    closeToast();

    if (!validateForm()) {
      showToast(
        "Revisa los campos marcados antes de continuar.",
        "error",
      );

      return;
    }

    setIsSubmitting(true);

    try {
      const name = form.name.trim();
      const email = form.email.trim();
      const phone = form.phone.trim();
      const message = form.message.trim();

      const whatsappMessage = [
        "Hola, Darkham Arquitectura.",
        "",
        "Me gustaría recibir información sobre sus servicios.",
        "",
        `Nombre: ${name}`,
        `Correo: ${email}`,
        `Teléfono: ${
          phone || "No indicado"
        }`,
        `Interés: ${form.interest}`,
        "",
        "Detalle del proyecto:",
        message,
      ].join("\n");

      const whatsappUrl =
        `https://wa.me/${whatsappNumber}?text=` +
        encodeURIComponent(
          whatsappMessage,
        );

      window.open(
        whatsappUrl,
        "_blank",
        "noopener,noreferrer",
      );

      setForm(initialForm);
      setErrors({});

      showToast(
        "Tu consulta fue enviada por WhatsApp. Un miembro del equipo de Darkham se pondrá en contacto contigo enseguida.",
        "success",
      );
    } catch {
      showToast(
        "No pudimos abrir WhatsApp. Inténtalo nuevamente.",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.page}>

      {/* TOAST */}

      <div
        className={`${styles.toast} ${
          toast.visible
            ? styles.toastVisible
            : ""
        } ${
          toast.type === "error"
            ? styles.toastError
            : styles.toastSuccess
        }`}
        role="status"
        aria-live="polite"
        aria-hidden={!toast.visible}
      >
        <div className={styles.toastIcon}>
          {toast.type === "error" ? (
            <X
              size={17}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          ) : (
            <CheckCircle
              size={17}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          )}
        </div>

        <p>{toast.message}</p>

        <button
          type="button"
          className={styles.toastClose}
          onClick={closeToast}
          aria-label="Cerrar mensaje"
        >
          <X
            size={16}
            strokeWidth={1.4}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* HERO */}

      <section className={styles.hero}>
        <div className={styles.heroInner}>

          <div className={styles.heroTop}>
            <span className={styles.heroLine} />

            <span>CONTACTO</span>
          </div>

          <div className={styles.heroContent}>
            <h1>
              Hablemos de
              <br />
              <span>arquitectura.</span>
            </h1>

            <p>
              Cuéntanos sobre tu proyecto,
              <br />
              idea o espacio.
            </p>
          </div>

          <div className={styles.heroBottom}>
            <span>DARKHAM</span>

            <span>
              ARQUITECTURA
            </span>
          </div>

        </div>
      </section>

      {/* CONTACTO */}

      <section className={styles.contact}>
        <div className={styles.wrapper}>

          <div className={styles.content}>

            {/* INFORMACIÓN */}

            <aside className={styles.info}>

              <div className={styles.infoHeader}>
                <h2>INICIEMOS</h2>
              </div>

              <p
                className={
                  styles.infoDescription
                }
              >
                Cada proyecto comienza con una
                conversación. Queremos conocer tu
                idea, entenderla y descubrir cómo
                podemos desarrollarla.
              </p>

              <div className={styles.details}>

                <div className={styles.detail}>
                  <span>EMAIL</span>

                  <a href="mailto:darkham.arquitectura@gmail.com">
                    darkham.arquitectura@gmail.com
                  </a>
                </div>

                <div className={styles.detail}>
                  <span>TELÉFONO</span>

                  <a href="tel:+51966253873">
                    +51 966 253 873
                  </a>
                </div>

                <div className={styles.detail}>
                  <span>UBICACIÓN</span>

                  <p>
                    Huancayo · Perú
                  </p>
                </div>

              </div>

            </aside>

            {/* FORMULARIO */}

            <div className={styles.formArea}>

              <form
                className={styles.form}
                onSubmit={handleSubmit}
                noValidate
              >

                <div className={styles.formGrid}>

                  {/* NOMBRE */}

                  <label
                    className={`${styles.field} ${
                      errors.name
                        ? styles.fieldError
                        : ""
                    }`}
                  >
                    <span>NOMBRE *</span>

                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      placeholder="Tu nombre"
                      autoComplete="name"
                      onChange={(event) =>
                        updateField(
                          "name",
                          event.target.value,
                        )
                      }
                      aria-invalid={
                        Boolean(errors.name)
                      }
                    />

                    {errors.name && (
                      <small>
                        {errors.name}
                      </small>
                    )}
                  </label>

                  {/* CORREO */}

                  <label
                    className={`${styles.field} ${
                      errors.email
                        ? styles.fieldError
                        : ""
                    }`}
                  >
                    <span>
                      CORREO ELECTRÓNICO *
                    </span>

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      placeholder="tu@email.com"
                      autoComplete="email"
                      onChange={(event) =>
                        updateField(
                          "email",
                          event.target.value,
                        )
                      }
                      aria-invalid={
                        Boolean(errors.email)
                      }
                    />

                    {errors.email && (
                      <small>
                        {errors.email}
                      </small>
                    )}
                  </label>

                  {/* TELÉFONO */}

                  <label
                    className={`${styles.field} ${
                      errors.phone
                        ? styles.fieldError
                        : ""
                    }`}
                  >
                    <span>TELÉFONO</span>

                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      placeholder="+51"
                      autoComplete="tel"
                      onChange={(event) =>
                        updateField(
                          "phone",
                          event.target.value,
                        )
                      }
                      aria-invalid={
                        Boolean(errors.phone)
                      }
                    />

                    {errors.phone && (
                      <small>
                        {errors.phone}
                      </small>
                    )}
                  </label>

                  {/* INTERÉS */}

                  <label
                    className={`${styles.field} ${styles.full} ${
                      errors.interest
                        ? styles.fieldError
                        : ""
                    }`}
                  >
                    <span>
                      ¿QUÉ NECESITAS? *
                    </span>

                    <select
                      name="interest"
                      value={form.interest}
                      onChange={(event) =>
                        updateField(
                          "interest",
                          event.target.value,
                        )
                      }
                      aria-invalid={
                        Boolean(errors.interest)
                      }
                    >
                      <option
                        value=""
                        disabled
                      >
                        Selecciona una opción
                      </option>

                      {interests.map(
                        (interest) => (
                          <option
                            key={interest}
                            value={interest}
                          >
                            {interest}
                          </option>
                        ),
                      )}
                    </select>

                    {errors.interest && (
                      <small>
                        {errors.interest}
                      </small>
                    )}
                  </label>

                  {/* MENSAJE */}

                  <label
                    className={`${styles.field} ${styles.full} ${
                      errors.message
                        ? styles.fieldError
                        : ""
                    }`}
                  >
                    <span>
                      CUÉNTANOS SOBRE TU PROYECTO *
                    </span>

                    <textarea
                      name="message"
                      value={form.message}
                      placeholder="Cuéntanos brevemente sobre tu proyecto..."
                      rows={5}
                      onChange={(event) =>
                        updateField(
                          "message",
                          event.target.value,
                        )
                      }
                      aria-invalid={
                        Boolean(errors.message)
                      }
                    />

                    {errors.message && (
                      <small>
                        {errors.message}
                      </small>
                    )}
                  </label>

                </div>

                <div className={styles.formBottom}>

                  <p>
                    Al enviar tu consulta,
                    recibirás atención directa
                    de un miembro del equipo
                    de Darkham.
                  </p>

                  <button
                    type="submit"
                    className={styles.submit}
                    disabled={isSubmitting}
                  >
                    <span>
                      {isSubmitting
                        ? "ABRIENDO WHATSAPP..."
                        : "ENVIAR POR WHATSAPP"}
                    </span>

                    <ArrowUpRight
                      className={styles.arrow}
                      size={17}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  </button>

                </div>

              </form>

            </div>

          </div>

          <footer className={styles.bottom}>
            <span>DARKHAM</span>

            <span>
              ARQUITECTURA · HUANCAYO · PERÚ
            </span>
          </footer>

        </div>
      </section>

    </main>
  );
}