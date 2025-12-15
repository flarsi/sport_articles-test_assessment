import { FormEvent, useState } from 'react';

type ArticleFormValues = {
  title: string;
  content: string;
  imageUrl?: string | null;
};

interface ArticleFormProps {
  initialValues?: ArticleFormValues;
  submitLabel?: string;
  isSubmitting?: boolean;
  serverError?: string | null;
  onSubmit: (values: ArticleFormValues) => Promise<void>;
}

const defaultValues: ArticleFormValues = {
  title: '',
  content: '',
  imageUrl: ''
};

export function ArticleForm({
  initialValues,
  submitLabel = 'Save',
  isSubmitting = false,
  serverError,
  onSubmit
}: ArticleFormProps) {
  const [values, setValues] = useState<ArticleFormValues>({ ...defaultValues, ...initialValues });
  const [errors, setErrors] = useState<Partial<Record<keyof ArticleFormValues, string>>>({});

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const newErrors: Partial<Record<keyof ArticleFormValues, string>> = {};

    if (!values.title?.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!values.content?.trim()) {
      newErrors.content = 'Content is required';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const payload: ArticleFormValues = {
      title: values.title.trim(),
      content: values.content.trim(),
      imageUrl: values.imageUrl?.trim() ? values.imageUrl.trim() : undefined
    };

    await onSubmit(payload);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="field-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={values.title}
          onChange={(event) => setValues((prev) => ({ ...prev, title: event.target.value }))}
          placeholder="Enter article title"
        />
        {errors.title && <span className="error">{errors.title}</span>}
      </div>

      <div className="field-group">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          value={values.content}
          onChange={(event) => setValues((prev) => ({ ...prev, content: event.target.value }))}
          placeholder="Enter article content"
          rows={6}
        />
        {errors.content && <span className="error">{errors.content}</span>}
      </div>

      <div className="field-group">
        <label htmlFor="imageUrl">Image URL (optional)</label>
        <input
          id="imageUrl"
          type="url"
          value={values.imageUrl ?? ''}
          onChange={(event) => setValues((prev) => ({ ...prev, imageUrl: event.target.value }))}
          placeholder="https://example.com/image.jpg"
        />
      </div>

      {serverError && <div className="error server-error">{serverError}</div>}

      <button className="primary" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}
