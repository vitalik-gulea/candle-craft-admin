export interface TranslationDictionary {
  auth: {
    login: {
      title: string
      subtitle: string
      emailLabel: string
      emailPlaceholder: string
      passwordLabel: string
      passwordPlaceholder: string
      showPassword: string
      hidePassword: string
      rememberMe: string
      submit: string
      errors: {
        emailRequired: string
        emailInvalid: string
        passwordRequired: string
        invalidCredentials: string
        unknown: string
      }
    }
    invitation: {
      title: string
      greeting: string
      passwordLabel: string
      passwordPlaceholder: string
      confirmLabel: string
      submit: string
      invalid: string
      conflict: string
      goToLogin: string
      errors: { passwordTooShort: string; passwordMismatch: string; unknown: string }
    }
  }
  sidebar: {
    brand: string
    tagline: string
    language: string
    logout: string
    openMenu: string
    closeMenu: string
    roles: {
      admin: string
      manager: string
    }
  }
  nav: {
    products: string
    categories: string
    unitsOfSale: string
    characteristicTypes: string
    notifications: string
    orders: string
    homepage: string
    uiTexts: string
    users: string
    telegram: string
    trash: string
    settings: string
    navigation: string
  }
  navigation: {
    subtitle: string
    subtitleFooter: string
    emptyFooter: string
    tabs: {
      header: string
      footer: string
    }
    add: string
    edit: string
    deleteAction: string
    empty: string
    dragHandle: string
    modal: {
      createTitle: string
      editTitle: string
      labelRo: string
      labelRu: string
      pickCategory: string
      pickCategoryPlaceholder: string
      url: string
      urlHint: string
    }
    delete: { title: string; message: string; confirm: string }
    errors: {
      required: string
      maxLength: string
      url: string
      notFound: string
      forbidden: string
      validation: string
      unknown: string
    }
  }
  uiTexts: {
    subtitle: string
    searchPlaceholder: string
    changedCount: string
    customized: string
    actions: { reset: string; resetRow: string; restoreDefault: string }
    sections: {
      meta: string
      nav: string
      aria: string
      drawer: string
      hero: string
      categoryGrid: string
      bestSellers: string
      searchModal: string
      shop: string
      productPage: string
      cart: string
      checkout: string
      deliveryMethods: string
      footer: string
    }
    toasts: { saved: string; restored: string }
    errors: { load: string; invalid: string; notFound: string; forbidden: string; unknown: string }
  }
  unitsOfSale: {
    breadcrumbCatalog: string
    add: string
    addFirst: string
    disabledSuffix: string
    dragHandle: string
    createInline: string
    columns: { ro: string; ru: string; status: string; actions: string }
    status: { active: string; disabled: string }
    actions: { edit: string; disable: string; enable: string }
    empty: { title: string; hint: string }
    modal: {
      createTitle: string
      editTitle: string
      nameRo: string
      nameRu: string
      sortOrder: string
      isActive: string
      isActiveHint: string
    }
    errors: {
      required: string
      maxLength: string
      integer: string
      validation: string
      notFound: string
      forbidden: string
      unknown: string
    }
  }
  characteristicTypes: {
    breadcrumbCatalog: string
    usedForVariations: string
    usedForVariationsHint: string
    addValue: string
    valueModal: {
      title: string
      valueRo: string
      valueRu: string
      hint: string
    }
    valueErrors: { required: string; conflict: string }
    add: string
    addFirst: string
    dragHandle: string
    columns: { key: string; ro: string; ru: string; unit: string; status: string; actions: string }
    status: { active: string; disabled: string }
    actions: { edit: string; disable: string; enable: string }
    empty: { title: string; hint: string }
    createInline: string
    modal: {
      createTitle: string
      editTitle: string
      key: string
      keyHint: string
      labelRo: string
      labelRu: string
      unit: string
      unitHint: string
      sortOrder: string
      isActive: string
      isActiveHint: string
    }
    errors: {
      required: string
      maxLength: string
      integer: string
      keyFormat: string
      validation: string
      conflict: string
      notFound: string
      forbidden: string
      unknown: string
    }
  }
  notifications: {
    add: string
    addFirst: string
    neverExpires: string
    columns: { message: string; status: string; expires: string; actions: string }
    status: { visible: string; hidden: string; expired: string }
    actions: { edit: string; delete: string; show: string; hide: string }
    empty: { title: string; hint: string }
    modal: {
      createTitle: string
      editTitle: string
      messageRo: string
      messageRu: string
      isActive: string
      isActiveHint: string
      noExpiry: string
      durationHours: string
      durationHint: string
      durationEditHint: string
    }
    delete: { title: string; confirm: string }
    errors: {
      required: string
      positiveInteger: string
      validation: string
      notFound: string
      forbidden: string
      unknown: string
    }
  }
  homepage: {
    subtitle: string
    emptySlot: string
    notPublished: string
    moveUp: string
    moveDown: string
    remove: string
    actions: { reset: string }
    categories: {
      title: string
      hint: string
      add: string
      pickerTitle: string
      search: string
    }
    products: {
      title: string
      hint: string
      add: string
      pickerTitle: string
      search: string
    }
    picker: { selected: string; add: string }
    toasts: { saved: string }
    errors: { load: string; unknown: string }
  }
  settings: {
    subtitle: string
    updatedAt: string
    hero: {
      title: string
      notSet: string
      upload: string
      uploading: string
      remove: string
      hint: string
    }
    delivery: {
      title: string
      label: string
      placeholder: string
      hint: string
      courierLabel: string
      courierPlaceholder: string
      novaPoshtaLabel: string
      novaPoshtaPlaceholder: string
      pricesHint: string
      overridesTitle: string
      overrideCityLabel: string
      overrideCityPlaceholder: string
      overrideCostLabel: string
      overrideCostPlaceholder: string
      overrideRemove: string
      addCity: string
      overridesHint: string
    }
    toasts: { heroSaved: string; heroRemoved: string; deliverySaved: string }
    errors: {
      load: string
      imageType: string
      imageSize: string
      upload: string
      threshold: string
      overrideCityRequired: string
      overrideCityDuplicate: string
      overrideCostInvalid: string
      unknown: string
      forbidden: string
      validation: string
    }
  }
  common: {
    comingSoon: string
    search: string
    create: string
    save: string
    cancel: string
    actions: string
    loading: string
    empty: string
    retry: string
    all: string
    yes: string
    no: string
  }
  trash: {
    subtitle: string
    empty: string
    purgeInDays: string
    filters: {
      label: string
      all: string
      product: string
      category: string
    }
    types: {
      product: string
      category: string
    }
    columns: {
      type: string
      name: string
      deletedAt: string
      purgeIn: string
      actions: string
    }
    actions: {
      restore: string
      permanentDelete: string
    }
    permanentDelete: {
      title: string
      confirm: string
      redirectLabel: string
      redirectNone: string
      redirectHint: string
    }
    toasts: {
      restored: string
      deleted: string
    }
    errors: {
      notFound: string
      forbidden: string
      unknown: string
    }
  }
  products: {
    title: string
    subtitle: string
    searchPlaceholder: string
    addProduct: string
    itemsCount: string
    stockUnit: string
    priceFrom: string
    variantInactive: string
    createDraft: string
    createTitle: string
    nameRo: string
    nameRu: string
    nameRoPlaceholder: string
    nameRuPlaceholder: string
    bulk: {
      selected: string
      hide: string
      delete: string
      hint: string
    }
    pagination: {
      prev: string
      next: string
    }
    filters: {
      categoryLabel: string
      statusLabel: string
    }
    columns: {
      image: string
      name: string
      category: string
      price: string
      stock: string
      status: string
      actions: string
    }
    stockStatus: {
      active: string
      low: string
      outOfStock: string
    }
    actions: {
      edit: string
      hide: string
      show: string
      copy: string
      trash: string
      restore: string
      permanentlyDelete: string
    }
    errors: {
      nameRoRequired: string
      nameRuRequired: string
      conflict: string
      notFound: string
      validation: string
      unknown: string
    }
    new: {
      breadcrumbProducts: string
      breadcrumbNew: string
      breadcrumbEdit: string
      title: string
      subtitle: string
      editTitle: string
      editSubtitle: string
      saveDraft: string
      save: string
      publish: string
      fillMock: string
      requiredBadge: string
      draftSaved: string
      published: string
      sections: {
        type: {
          title: string
          simple: string
          simpleHint: string
          variations: string
          variationsHint: string
          note: string
        }
        basicInfo: {
          title: string
          name: string
          namePlaceholderRo: string
          namePlaceholderRu: string
          shortDescription: string
          shortDescriptionPlaceholderRo: string
          shortDescriptionPlaceholderRu: string
          fullDescription: string
          fullDescriptionPlaceholderRo: string
          fullDescriptionPlaceholderRu: string
          usageInstructions: string
          usageInstructionsPlaceholder: string
        }
        media: {
          title: string
          dropzoneTitle: string
          dropzoneHint: string
          addSlot: string
          remove: string
          uploading: string
          mainImageAlt: string
          galleryAlt: string
          altPlaceholderRo: string
          altPlaceholderRu: string
        }
        inventory: {
          title: string
          price: string
          discountPrice: string
          discountPricePlaceholder: string
          stock: string
          sku: string
          skuPlaceholder: string
          hint: string
        }
        variants: {
          title: string
          add: string
          saveFirst: string
          managedNote: string
          empty: string
          image: {
            label: string
            hint: string
            upload: string
            replace: string
            remove: string
          }
          columns: {
            image: string
            options: string
            sku: string
            price: string
            stock: string
            active: string
            actions: string
          }
          actions: { delete: string; confirmDelete: string; cancel: string }
          modal: {
            title: string
            sku: string
            skuPlaceholder: string
            price: string
            discountPrice: string
            discountStart: string
            discountEnd: string
            stock: string
            isActive: string
            options: string
            addOption: string
            removeOption: string
            attribute: string
            attributePlaceholder: string
            noAttributes: string
            value: string
            valuePlaceholder: string
            noValues: string
          }
          errors: {
            required: string
            priceInvalid: string
            discountPriceInvalid: string
            discountPriceTooHigh: string
            discountPeriodInvalid: string
            stockInvalid: string
            optionsRequired: string
            optionsDuplicate: string
            conflict: string
            axesMismatch: string
            validation: string
            notFound: string
            forbidden: string
            unknown: string
            noPublishableVariant: string
          }
        }
        categoryStatus: {
          title: string
          mainCategory: string
          mainCategoryPlaceholder: string
          additionalCategories: string
          additionalCategoriesPlaceholder: string
          status: string
          statusOptions: {
            draft: string
            published: string
            hidden: string
          }
          newBadge: string
        }
        characteristics: {
          title: string
          unitOfSale: string
          unitOfSalePlaceholder: string
          listTitle: string
          type: string
          typePlaceholder: string
          valueRo: string
          valueRu: string
          valuePlaceholderRo: string
          valuePlaceholderRu: string
          add: string
          remove: string
          empty: string
        }
        seo: {
          title: string
          seoTitle: string
          seoTitlePlaceholderRo: string
          seoTitlePlaceholderRu: string
          metaDescription: string
          metaDescriptionPlaceholderRo: string
          metaDescriptionPlaceholderRu: string
          slug: string
          slugHint: string
        }
        badges: {
          title: string
          discountStart: string
          discountEnd: string
        }
        readiness: {
          title: string
          nameAndSlug: string
          shortDescription: string
          mainCategory: string
          unitOfSale: string
          mainImage: string
          seo: string
          priceAndStock: string
          characteristics: string
          variants: string
          blockedTitle: string
          blockedHint: string
        }
      }
      errors: {
        nameRoRequired: string
        nameRuRequired: string
        tooLong: string
        shortDescriptionRoRequired: string
        shortDescriptionRuRequired: string
        fullDescriptionRoRequired: string
        fullDescriptionRuRequired: string
        priceRequired: string
        priceInvalid: string
        discountPriceInvalid: string
        discountPriceTooHigh: string
        stockRequired: string
        stockInvalid: string
        categoryRequired: string
        slugRoRequired: string
        slugRuRequired: string
        slugInvalid: string
        seoTitleRoRequired: string
        seoTitleRuRequired: string
        metaDescriptionRoRequired: string
        metaDescriptionRuRequired: string
        discountPeriodInvalid: string
        imageUploadFailed: string
        galleryFailed: string
        createFailed: string
        updateFailed: string
        loadFailed: string
        notFound: string
        characteristicsIncomplete: string
        characteristicsDuplicate: string
        characteristicsTooLong: string
        invalidFields: string
        mainImageRequired: string
      }
    }
  }
  categories: {
    breadcrumbManagement: string
    addCategory: string
    searchPlaceholder: string
    itemsCount: string
    productsCount: string
    subcategoriesCount: string
    expand: string
    collapse: string
    views: { list: string; order: string }
    order: { hint: string; dragHandle: string; moveUp: string; moveDown: string }
    deleteWithChildren: { title: string; message: string; confirm: string }
    createTitle: string
    editTitle: string
    create: string
    nameRo: string
    nameRu: string
    nameRoPlaceholder: string
    nameRuPlaceholder: string
    publishNow: string
    new: {
      saveDraft: string
      publish: string
      basic: { title: string; hint: string }
      name: string
      namePlaceholderRo: string
      namePlaceholderRu: string
      url: string
      urlPlaceholder: string
      urlHint: string
      parent: string
      parentNone: string
      parentHint: string
      image: string
      dropzoneTitle: string
      dropzoneHint: string
      uploading: string
      removeImage: string
      alt: string
      altPlaceholder: string
      altHint: string
      description: string
      descriptionPlaceholder: string
      seo: {
        title: string
        hint: string
        seoTitle: string
        seoTitlePlaceholder: string
        metaDescription: string
        metaDescriptionPlaceholder: string
      }
      faq: {
        title: string
        hint: string
        optional: string
        question: string
        questionPlaceholder: string
        answer: string
        answerPlaceholder: string
        add: string
        remove: string
      }
      visibility: {
        title: string
        status: string
        catalog: string
        catalogHint: string
        navigation: string
        navigationHint: string
        homepage: string
        homepageHint: string
        homepageOrder: string
        subcategories: string
        subcategoriesHint: string
      }
      readiness: { title: string; name: string; url: string; image: string }
    }
    status: {
      draft: string
      published: string
    }
    actions: {
      edit: string
      hide: string
      show: string
      trash: string
      restore: string
      permanentlyDelete: string
    }
    errors: {
      nameRoRequired: string
      nameRuRequired: string
      conflict: string
      notFound: string
      validation: string
      unknown: string
      imageUploadFailed: string
      slugInvalid: string
      faqIncomplete: string
      faqFailed: string
    }
  }
  users: {
    title: string
    subtitle: string
    invite: {
      title: string
      hint: string
      email: string
      fullName: string
      role: string
      submit: string
      sent: string
      errors: {
        conflict: string
        validation: string
        forbidden: string
        unknown: string
        emailRequired: string
        nameRequired: string
      }
    }
  }
  telegram: {
    title: string
    subtitle: string
    empty: string
    newRequestsBadge: string
    tabs: Record<'pending' | 'approved' | 'rejected' | 'revoked', string>
    columns: {
      subscriber: string
      username: string
      createdAt: string
      status: string
      decidedBy: string
      actions: string
    }
    status: Record<'pending' | 'approved' | 'rejected' | 'revoked', string>
    actions: Record<'approved' | 'rejected' | 'revoked', string>
    pagination: { prev: string; next: string; summary: string }
    toasts: { statusChanged: string; statusConflict: string }
    errors: { forbidden: string; validation: string; unknown: string }
  }
  orders: {
    title: string
    subtitle: string
    searchPlaceholder: string
    itemsCount: string
    newOrdersBadge: string
    export: {
      button: string
      csv: string
      pdf: string
      failed: string
    }
    filters: {
      status: string
      deliveryMethod: string
      paymentMethod: string
      paymentResult: string
      source: string
      dateFrom: string
      dateTo: string
      reset: string
      toggle: string
    }
    columns: {
      number: string
      date: string
      customer: string
      phone: string
      total: string
      source: string
      delivery: string
      payment: string
      paymentResult: string
      status: string
    }
    status: Record<'new' | 'completed' | 'cancelled', string>
    deliveryMethod: Record<'courier' | 'post' | 'pickup', string>
    b2bBadge: string
    archive: {
      tabs: { orders: string; archive: string }
      title: string
      subtitle: string
      button: string
      restore: string
      archivedBadge: string
      archivedAt: string
      onlyFinalHint: string
      dialog: { title: string; message: string; confirm: string; back: string }
      toasts: { archived: string; restored: string }
      errors: { conflict: string; notFound: string }
    }
    paymentMethod: Record<'cash' | 'online', string>
    paymentResult: Record<'pending' | 'success' | 'failed', string>
    source: Record<
      'organic_search' | 'direct' | 'instagram' | 'facebook' | 'referral' | 'other' | 'unknown',
      string
    >
    pagination: {
      prev: string
      next: string
      summary: string
    }
    errors: {
      forbidden: string
      notFound: string
      conflict: string
      validation: string
      required: string
      emailInvalid: string
      phoneInvalid: string
      unknown: string
    }
    details: {
      back: string
      title: string
      createdAt: string
      print: string
      printTitle: string
      language: string
      company: {
        title: string
        b2b: string
        name: string
        idno: string
        vatCode: string
        legalAddress: string
      }
      customer: {
        title: string
        firstName: string
        lastName: string
        phone: string
        email: string
      }
      delivery: {
        title: string
        method: string
        city: string
        postalCode: string
        address: string
        pickupDetails: string
        village: string
        nearestBranch: string
      }
      payment: {
        title: string
        method: string
        result: string
      }
      items: {
        title: string
        product: string
        sku: string
        price: string
        quantity: string
        lineTotal: string
        discount: string
      }
      totals: {
        subtotal: string
        deliveryCost: string
        total: string
        free: string
      }
      source: {
        title: string
        source: string
        utmSource: string
        utmMedium: string
        utmCampaign: string
        referrer: string
      }
      customerComment: string
      adminComment: {
        title: string
        hint: string
        placeholder: string
      }
      save: string
      noChanges: string
      toasts: {
        saved: string
        statusChanged: string
        statusConflict: string
      }
      statusPanel: {
        title: string
        noActions: string
        actions: Record<'completed' | 'cancelled', string>
        hints: {
          completedDelivery: string
          completedPickup: string
          cancelled: string
        }
      }
      cancelDialog: {
        title: string
        message: string
        confirm: string
        back: string
      }
      history: {
        title: string
        empty: string
        system: string
        emptyValue: string
        fields: Record<
          | 'status'
          | 'firstName'
          | 'lastName'
          | 'phone'
          | 'email'
          | 'deliveryCity'
          | 'deliveryPostalCode'
          | 'deliveryAddress'
          | 'adminComment'
          | 'archived',
          string
        >
        archivedValues: Record<'true' | 'false', string>
      }
    }
  }
}
