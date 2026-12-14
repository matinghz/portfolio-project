import { HugeiconsIcon } from "@hugeicons/react";

const FilledButton = ({
    title,
    style = "primary",
    size = "md",
    disabled = false,
    leftIcon: LeftIcon,
    rightIcon: RightIcon,
    customeStyle,
    isLink = true,
    linkValue = "#"
}) => {
    const sizes = {
        sm: { btnSize: "px-4 py-2 text-[12px] h-[36px]", iconSize: 16 },
        md: { btnSize: "px-5 py-3 text-[16px] h-[51px]", iconSize: 20 },
        lg: { btnSize: "px-6 py-4 text-[20px] h-[67px]", iconSize: 24 },
    };

    const styles = {
        primary: `text-white bg-primary-600 hover:bg-primary-700 active:bg-primary-800 disabled:bg-primary-200`,

        secondary: `text-white bg-secondary-500 hover:bg-secondary-600 active:bg-secondary-700 disabled:bg-secondary-200`,

        outline: `border border-primary-600 text-primary-600 hover:border-primary-700 hover:text-primary-700 active:border-primary-800 active:text-primary-800`,

        danger: `text-white bg-danger-500 hover:bg-danger-600 active:bg-danger-700 disabled:bg-danger-200`,
    };

    return (
        <>
            {
                isLink
                    ? (
                        <a
                            href={linkValue}
                            target="_blank"
                            disabled={disabled}
                            className={`
                            ${sizes[size].btnSize}
                            ${styles[style]}
                            ${customeStyle}
                            flex items-center justify-center gap-2 rounded-full font-bold transition cursor-pointer disabled:cursor-not-allowed
                        `}
                        >
                            {RightIcon && (<HugeiconsIcon icon={RightIcon} size={sizes[size].iconSize} />)}

                            {title}

                            {LeftIcon && (<HugeiconsIcon icon={LeftIcon} size={sizes[size].iconSize} />)}
                        </a >
                    )
                    : (
                        <button
                            disabled={disabled}
                            className={`
                            ${sizes[size].btnSize}
                            ${styles[style]}
                            ${customeStyle}
                            flex items-center justify-center gap-2 rounded-full font-bold transition cursor-pointer disabled:cursor-not-allowed
                        `}
                        >
                            {RightIcon && (<HugeiconsIcon icon={RightIcon} size={sizes[size].iconSize} />)}

                            {title}

                            {LeftIcon && (<HugeiconsIcon icon={LeftIcon} size={sizes[size].iconSize} />)}
                        </button >
                    )
            }
        </>
    );
};

export { FilledButton };