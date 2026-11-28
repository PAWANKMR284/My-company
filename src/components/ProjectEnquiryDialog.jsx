import { useEffect, useRef } from "react";
import { ContactForm } from "./ContactForm";
import { Eyebrow } from "./Brand";

export function ProjectEnquiryDialog({ onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      className="project-dialog"
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="project-dialog-content">
        <button
          className="project-dialog-close"
          type="button"
          onClick={onClose}
          aria-label="Close project enquiry form"
        >
          <span aria-hidden="true">×</span>
        </button>
        <Eyebrow>Start a project</Eyebrow>
        <h2 id="project-dialog-title">Tell us what you have in mind.</h2>
        <p className="project-dialog-intro">
          Share a few details and our team will get back to you.
        </p>
        <ContactForm />
      </div>
    </dialog>
  );
}
