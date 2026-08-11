function BrandMark({ size = 48, withName = false, light = false }) {
  return (
    <span className={`pn-brand ${withName ? "pn-brand--named" : ""}`}>
      <span
        className="pn-brand__mark"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <span className="pn-brand__pulse pn-brand__pulse--one" />
        <span className="pn-brand__pulse pn-brand__pulse--two" />
        <span className="pn-brand__pulse pn-brand__pulse--three" />
        <span className="pn-brand__pulse pn-brand__pulse--four" />
      </span>

      {withName && (
        <span className={`pn-brand__copy ${light ? "pn-brand__copy--light" : ""}`}>
          <strong>PulseNova</strong>
          <small>سلامت هوشمند، هر روز</small>
        </span>
      )}
    </span>
  )
}

export default BrandMark
