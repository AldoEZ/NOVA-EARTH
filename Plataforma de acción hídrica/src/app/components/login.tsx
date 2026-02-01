import { useEffect, useState } from "react";
import { X } from "lucide-react";
import nedLogo from "../../data/ned_logo.jpeg";

type LoginData = {
  email: string;
  password: string;
};

type SignupData = {
  name: string;
  email: string;
  phone: string;
  address: string;
  password?: string;
};

type Props = {
  open: boolean;
  onClose?: () => void; // opcional si quieres permitir cerrar manualmente
  onSuccess: (data: LoginData | SignupData) => void;
};

/**
 * Componente único que:
 * - Al abrir: muestra animación del logo (pop-in -> hold -> pop-out)
 * - Luego aparece el formulario (login por defecto)
 * - Tiene toggle a "Crear cuenta" (signup) con campos: nombre, correo, teléfono, domicilio (+ contraseña)
 * - No realiza llamadas externas. onSuccess se dispara con los datos cuando el formulario es válido.
 * - onClose es opcional; si no se provee, el modal no se puede cerrar manualmente (se cierra sólo en onSuccess).
 */
export default function LoginComponent({ open, onClose, onSuccess }: Props) {
  // montaje / animaciones
  const [mounted, setMounted] = useState(false);
  const [showLogoStage, setShowLogoStage] = useState(false); // logo grande al inicio
  const [showForm, setShowForm] = useState(false); // formulario apareciendo después

  // modo: 'login' | 'signup'
  const [mode, setMode] = useState<"login" | "signup">("login");

  // inputs login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // inputs signup
  const [sName, setSName] = useState("");
  const [sEmail, setSEmail] = useState("");
  const [sPhone, setSPhone] = useState("");
  const [sAddress, setSAddress] = useState("");
  const [sPassword, setSPassword] = useState("");

  const [error, setError] = useState<string | null>(null);

  // Duraciones en ms (ajustables)
  const LOGO_IN = 420;
  const LOGO_HOLD = 700;
  const LOGO_OUT = 320;
  const FORM_IN_DELAY = 120;

  useEffect(() => {
    let t1: number | undefined;
    let t2: number | undefined;
    let tUnmount: number | undefined;

    if (open) {
      setMounted(true);
      // iniciar secuencia: pop-in logo
      requestAnimationFrame(() => setShowLogoStage(true));

      // programar pop-out del logo
      t1 = window.setTimeout(() => {
        setShowLogoStage(false); // inicia pop-out
      }, LOGO_IN + LOGO_HOLD);

      // cuando termine pop-out, mostrar form
      t2 = window.setTimeout(() => {
        setShowForm(true);
      }, LOGO_IN + LOGO_HOLD + LOGO_OUT + FORM_IN_DELAY);
    } else {
      // cerrar: esconder form y desmontar después de pequeña animación
      setShowForm(false);
      tUnmount = window.setTimeout(() => {
        setMounted(false);
        setShowLogoStage(false);
        // limpiar campos
        setEmail("");
        setPassword("");
        setSName("");
        setSEmail("");
        setSPhone("");
        setSAddress("");
        setSPassword("");
        setError(null);
        setMode("login");
      }, 250);
    }

    return () => {
      if (t1) window.clearTimeout(t1);
      if (t2) window.clearTimeout(t2);
      if (tUnmount) window.clearTimeout(tUnmount);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Validaciones y handlers
  const handleLogin = () => {
    setError(null);
    if (!email.trim() || !password.trim()) {
      setError("Completa correo y contraseña.");
      return;
    }
    // No se hace llamada: pasar al onSuccess los datos de login
    onSuccess({ email: email.trim(), password: password.trim() });
  };

  const handleSignup = () => {
    setError(null);
    if (!sName.trim() || !sEmail.trim() || !sPhone.trim() || !sAddress.trim()) {
      setError("Completa todos los campos de creación de cuenta.");
      return;
    }
    // opcional: si quieres contraseña en signup la validas
    // aquí incluimos password si se provee
    const payload: SignupData = {
      name: sName.trim(),
      email: sEmail.trim(),
      phone: sPhone.trim(),
      address: sAddress.trim(),
      password: sPassword.trim() || undefined,
    };
    // No se hace llamada: pasar al onSuccess
    onSuccess(payload);
  };

  if (!mounted) return null;

  return (
    <>
      <style>{`
        /* Animaciones */
        @keyframes ned-pop-in {
          0% { transform: scale(0.6) rotate(-8deg); opacity: 0; }
          60% { transform: scale(1.08) rotate(6deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes ned-pop-out {
          0% { transform: scale(1) rotate(0deg); opacity: 1; }
          100% { transform: scale(0.6) rotate(6deg); opacity: 0; }
        }
        @keyframes form-pop-in {
          0% { transform: translateY(8px) scale(0.98); opacity: 0; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        @keyframes form-pop-out {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          100% { transform: translateY(8px) scale(0.98); opacity: 0; }
        }

        .login-root {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.52);
        }

        /* Logo grande (stage inicial) */
        .logo-stage {
          width: 160px;
          height: 160px;
          border-radius: 18px;
          overflow: hidden;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 20px 50px rgba(2,6,23,0.35);
          transition: transform 220ms, opacity 220ms;
        }

        .logo-enter { animation: ned-pop-in ${LOGO_IN}ms cubic-bezier(.2,.9,.25,1) both; }
        .logo-exit  { animation: ned-pop-out ${LOGO_OUT}ms cubic-bezier(.2,.9,.25,1) both; }

        .logo-img { width: 84%; height: 84%; object-fit: contain; display:block; }

        /* Card del form */
        .form-card {
          width: min(92%, 420px);
          background: white;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 18px 40px rgba(2,6,23,0.18);
          border: 1px solid rgba(0,0,0,0.04);
        }

        .form-enter { animation: form-pop-in 260ms cubic-bezier(.2,.9,.25,1) both; }
        .form-exit  { animation: form-pop-out 180ms ease both; }

        .input {
          width: 100%;
          padding: 10px 12px;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          outline: none;
        }

        .btn {
          display:inline-flex;
          align-items:center;
          justify-content:center;
          gap:8px;
          width:100%;
          padding:10px 12px;
          border-radius:12px;
          font-weight:600;
          cursor:pointer;
        }

        .logo-small {
          width: 56px;
          height: 56px;
          border-radius: 10px;
          overflow: hidden;
          display:flex;
          align-items:center;
          justify-content:center;
          background: linear-gradient(135deg, rgba(59,130,246,0.06), rgba(6,182,212,0.04));
          border: 1px solid rgba(0,0,0,0.04);
          margin-right: 12px;
        }

      `}</style>

      <div className="login-root" role="dialog" aria-modal="true">
        <div
          className="login-backdrop"
          onClick={() => {
            // cerrar solo si onClose fue provisto
            if (onClose) onClose();
          }}
        />

        {/* STAGE: Logo inicial (grande) */}
        {showLogoStage && (
          <div
            className={`logo-stage ${showLogoStage ? "logo-enter" : "logo-exit"}`}
            style={{ zIndex: 100000 }}
            aria-hidden
          >
            <img src={nedLogo} alt="NED" className="logo-img" />
          </div>
        )}

        {/* STAGE: Formulario (login / signup) */}
        {showForm && (
          <div className={`form-card ${showForm ? "form-enter" : "form-exit"}`} style={{ zIndex: 100001 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center" }}>
                {/* Logo pequeño dentro del form */}
                <div className="logo-small" aria-hidden>
                  <img src={nedLogo} alt="NED" style={{ width: "78%", height: "78%", objectFit: "contain" }} />
                </div>
                <div>
                  <h2 style={{ fontSize: 18, fontWeight: 700 }}>Nova Earth</h2>
                  <p style={{ marginTop: 2, color: "#6b7280", fontSize: 13 }}>
                    Plataforma comunitaria para el cuidado del agua
                  </p>
                </div>
              </div>

              {/* cerrar solo si onClose provisto */}
              {onClose && (
                <button onClick={onClose} aria-label="Cerrar" style={{ background: "transparent", border: "none", cursor: "pointer" }}>
                  <X />
                </button>
              )}
            </div>

            <div style={{ marginBottom: 12, display: "flex", gap: 8, alignItems: "center" }}>
              <button
                onClick={() => { setMode("login"); setError(null); }}
                style={{
                  padding: "8px 12px",
                  borderRadius: 10,
                  border: mode === "login" ? "1px solid #2563eb" : "1px solid #e5e7eb",
                  background: mode === "login" ? "#ebf4ff" : "white",
                  cursor: "pointer",
                }}
              >
                Iniciar sesión
              </button>

              <button
                onClick={() => { setMode("signup"); setError(null); }}
                style={{
                  padding: "8px 12px",
                  borderRadius: 10,
                  border: mode === "signup" ? "1px solid #2563eb" : "1px solid #e5e7eb",
                  background: mode === "signup" ? "#ebf4ff" : "white",
                  cursor: "pointer",
                }}
              >
                Crear cuenta
              </button>
            </div>

            {mode === "login" ? (
              <div style={{ display: "grid", gap: 10 }}>
                <div>
                  <label style={{ fontSize: 13, color: "#374151" }}>Correo</label>
                  <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="correo@ejemplo.com" />
                </div>

                <div>
                  <label style={{ fontSize: 13, color: "#374151" }}>Contraseña</label>
                  <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                </div>

                {error && <div style={{ background: "#fff1f2", border: "1px solid #fecaca", padding: 10, borderRadius: 10, color: "#7f1d1d" }}>{error}</div>}

                <button
                  className="btn"
                  onClick={handleLogin}
                  style={{
                    background: email.trim() && password.trim() ? "#2563eb" : "#e5e7eb",
                    color: email.trim() && password.trim() ? "white" : "#9ca3af",
                  }}
                >
                  Iniciar sesión
                </button>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 10 }}>
                <div>
                  <label style={{ fontSize: 13, color: "#374151" }}>Nombre completo</label>
                  <input className="input" type="text" value={sName} onChange={(e) => setSName(e.target.value)} placeholder="Tu nombre completo" />
                </div>

                <div>
                  <label style={{ fontSize: 13, color: "#374151" }}>Correo</label>
                  <input className="input" type="email" value={sEmail} onChange={(e) => setSEmail(e.target.value)} placeholder="correo@ejemplo.com" />
                </div>

                <div>
                  <label style={{ fontSize: 13, color: "#374151" }}>Teléfono</label>
                  <input className="input" type="tel" value={sPhone} onChange={(e) => setSPhone(e.target.value)} placeholder="55 1234 5678" />
                </div>

                <div>
                  <label style={{ fontSize: 13, color: "#374151" }}>Domicilio</label>
                  <input className="input" type="text" value={sAddress} onChange={(e) => setSAddress(e.target.value)} placeholder="Calle, número, colonia" />
                </div>

                <div>
                  <label style={{ fontSize: 13, color: "#374151" }}>Contraseña (opcional)</label>
                  <input className="input" type="password" value={sPassword} onChange={(e) => setSPassword(e.target.value)} placeholder="Elige una contraseña (opcional)" />
                </div>

                {error && <div style={{ background: "#fff1f2", border: "1px solid #fecaca", padding: 10, borderRadius: 10, color: "#7f1d1d" }}>{error}</div>}

                <button
                  className="btn"
                  onClick={handleSignup}
                  style={{
                    background: sName.trim() && sEmail.trim() && sPhone.trim() && sAddress.trim() ? "#16a34a" : "#e5e7eb",
                    color: sName.trim() && sEmail.trim() && sPhone.trim() && sAddress.trim() ? "white" : "#9ca3af",
                  }}
                >
                  Crear cuenta
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
