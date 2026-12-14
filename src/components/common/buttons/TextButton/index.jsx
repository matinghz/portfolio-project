import React from 'react'

const TextButton = ({
    title,
    style = "tertiary",
    size = "md",
    disabled = false,
    leftIcon: LeftIcon,
    rightIcon: RightIcon,
}) => {

    const sizes = {
        sm: { btnSize: "px-1 py-0.5 text-[12px] h-[24px]", iconSize: 16 },
        md: { btnSize: "px-3 py-1 text-[16px] h-[35px]", iconSize: 20 },
        lg: { btnSize: "px-4 py-2 text-[20px] h-[49px]", iconSize: 24 },
    };

    const styles = {
        tertiary: `
      text-neutral-500
      hover:text-neutral-600
      active:text-neutral-700
      disabled:text-neutral-300
    `,

        link: `
      text-primary-600
      hover:text-primary-700
      active:text-primary-800
      disabled:text-primary-200
    `,
    };

    return (
        <button
            disabled={disabled}
            className={`
        ${sizes[size].btnSize}
        ${styles[style]}
        flex items-center justify-center gap-2
        rounded-full
        transition
        cursor-pointer
        disabled:cursor-not-allowed
      `}
        >
            {RightIcon && (<HugeiconsIcon icon={RightIcon} size={sizes[size].iconSize} />)}

            {title}

            {LeftIcon && (<HugeiconsIcon icon={LeftIcon} size={sizes[size].iconSize} />)}
        </button>
    )
}

export default TextButton