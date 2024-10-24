export const scrollToElement = (ref, offset) => {
  const elementPosition = ref.current.getBoundingClientRect().top

  const scrollPosition =
    elementPosition + window.pageYOffset + (offset ? offset : 0)

  window.scrollTo({
    top: scrollPosition,
  })
}

export const scrollToTop = () => {
  window.scrollTo({ top: 0 })
}
