import { MicroProps } from '!/components/App/types'
type Created = (...agrs: Function[]) => void
type Updated = (...agrs: Function[]) => void
type Unmounted = (...agrs: Function[]) => void
declare global {
	declare interface QiankunProps extends MicroProps {}
	declare interface Window {
		created: Created
		updated: Updated
		unmounted: Unmounted
	}
	const created: Created
	const updated: Updated
	const unmounted: Unmounted
}
