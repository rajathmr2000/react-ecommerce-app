export default function Button({ text, onClickCallBack }) {
  return (
    <div onClick={onClickCallBack}>{text}</div>
  )
}
