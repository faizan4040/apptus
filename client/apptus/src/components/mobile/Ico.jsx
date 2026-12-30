/* Draws an icon that is stored in data: <Ico of={app.icon} size={20} /> */
export default function Ico({ of, ...rest }) {
  const Icon = of;
  return <Icon {...rest} />;
}
