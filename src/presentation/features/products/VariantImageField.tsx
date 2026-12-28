import { useEffect, useRef, useState } from 'react'
import { uploadImageUseCase } from '../../../application/uploads/upload-image.use-case'
import type { UploadedImage } from '../../../domain/uploads/types'
import { uploadsApi } from '../../../infrastructure/uploads/uploads.api'
import { useTranslation } from '../../../shared/i18n'

interface VariantImageFieldProps {
  imageUrl: string | null
  isDisabled?: boolean
  onChange: (image: UploadedImage | null) => void
  onUploadingChange?: (isUploading: boolean) => void
}

export function VariantImageField({
  imageUrl,
  isDisabled = false,
  onChange,
  onUploadingChange,
}: VariantImageFieldProps) {
  const { t } = useTranslation()
  const [isUploading, setIsUploading] = useState(false)
  const [hasError, setHasError] = useState(false)
  const isMounted = useRef(true)
  const isLocked = isDisabled || isUploading

  useEffect(() => {
    isMounted.current = true
    return () => {
      isMounted.current = false
    }
  }, [])

  function changeUploading(next: boolean) {
    setIsUploading(next)
    onUploadingChange?.(next)
  }

  async function upload(file: File) {
    setHasError(false)
    changeUploading(true)
    try {
      const uploaded = await uploadImageUseCase(uploadsApi, file)
      if (isMounted.current) onChange(uploaded)
    } catch {
      if (isMounted.current) setHasError(true)
    } finally {
      if (isMounted.current) changeUploading(false)
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="relative size-14">
        <label
          className={`flex size-14 items-center justify-center overflow-hidden rounded-lg border border-field-border bg-surface-soft focus-within:border-accent ${
            isLocked ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
          }`}
        >
          <input
            type="file"
            accept="image/png,image/jpeg"
            className="sr-only"
            disabled={isLocked}
            aria-label={t(
              imageUrl
                ? 'products.new.sections.variants.image.replace'
                : 'products.new.sections.variants.image.upload',
            )}
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (file) void upload(file)
              event.target.value = ''
            }}
          />
          {isUploading ? (
            <span className="text-xs text-accent">…</span>
          ) : imageUrl ? (
            <img
              src={imageUrl}
              alt=""
              referrerPolicy="no-referrer"
              className="size-full object-cover"
            />
          ) : (
            <svg className="size-4 text-accent" aria-hidden="true">
              <use href="#plus-icon" />
            </svg>
          )}
        </label>
        {imageUrl && !isLocked ? (
          <button
            type="button"
            onClick={() => {
              setHasError(false)
              onChange(null)
            }}
            className="absolute right-0.5 top-0.5 flex size-5 items-center justify-center rounded-full bg-white/90 text-accent"
            aria-label={t('products.new.sections.variants.image.remove')}
          >
            <svg className="size-3" aria-hidden="true">
              <use href="#x-icon" />
            </svg>
          </button>
        ) : null}
      </div>
      {hasError ? (
        <p role="alert" className="text-xs text-danger">
          {t('products.new.errors.imageUploadFailed')}
        </p>
      ) : null}
    </div>
  )
}
