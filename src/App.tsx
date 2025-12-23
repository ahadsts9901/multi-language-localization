import { T, Var, useGT, LocaleSelector, useLocale } from "gt-react";

const App = () => {
  const t = useGT()
  const locale = useLocale();

  return (
    <>
      <LocaleSelector
        locales={['en', 'fr', 'zh']}
      />
      <T>
        <p>
          This gets translated. <Var>This does not.</Var>
        </p>
        <p>
          {t("This also gets translated.")}
        </p>
        <p>Current locale: {locale}</p>
      </T>
    </>
  )
}

export default App