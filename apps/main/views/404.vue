<template>
	<div
		class="relative h-full w-full select-none overflow-hidden bg-cover bg-left-top bg-repeat-x font-light"
		:style="{
			fontFamily: 'Dosis, sans-serif',
			backgroundImage: `url(${bgPurple})`,
		}"
	>
		<div
			class="absolute top-0 left-0 z-10 h-full w-full bg-contain bg-left-top bg-repeat"
			:style="{ backgroundImage: `url(${overlayStars})` }"
		>
			<div
				class="absolute z-10 text-center"
				:style="{
					top: '50%',
					left: '50%',
					width: '15.625%',
					transform: 'translate(-50%, -50%)',
				}"
			>
				<img
					class="block"
					:src="svg404"
					:style="{ marginBottom: '2vh' }"
				/>
				<button
					class="not-found-close cursor-pointer rounded-full border-0 text-sm font-medium text-white"
					type="button"
					:style="{
						height: '2em',
						width: '6em',
						backgroundColor: '#9b77cf',
						fontFamily: 'inherit',
					}"
					@click="close"
				>
					{{ t('close') }}
				</button>
			</div>
			<img
				class="absolute"
				:src="svgRocket"
				:style="{
					top: '75%',
					left: '10%',
					width: '2.1%',
					transform: 'translateX(-2.6vw)',
					animation: 'not-found-rocket 200s linear infinite both',
				}"
			/>
			<img
				class="absolute"
				:src="svgEarth"
				:style="{
					top: '20%',
					left: '15%',
					width: '5.2%',
					animation: 'not-found-earth 200s linear infinite both',
				}"
			/>
			<img
				class="absolute"
				:src="svgMoon"
				:style="{ top: '12%', left: '25%', width: '4.2%' }"
			/>
			<div
				class="absolute"
				:style="{
					top: '60%',
					right: '20%',
					width: '7.3%',
					willChange: 'transform',
					animation:
						'not-found-astronaut 50s infinite linear both alternate',
				}"
			>
				<img
					class="block"
					:src="svgAstronaut"
					:style="{
						animation:
							'not-found-astronaut-spin 200s infinite linear both alternate',
					}"
				/>
			</div>
			<div
				v-for="(star, index) in stars"
				:key="index"
				class="absolute rounded-full bg-white"
				:style="{
					top: star.top,
					left: star.left,
					width: '3px',
					height: '3px',
					opacity: 0.3,
					willChange: 'opacity',
					animation: `not-found-star 2s ${star.delay} infinite ease-in-out alternate`,
				}"
			/>
		</div>
	</div>
</template>

<script lang="ts" setup>
import svg404 from '../assets/404/404.svg'
import svgRocket from '../assets/404/rocket.svg'
import svgEarth from '../assets/404/earth.svg'
import svgMoon from '../assets/404/moon.svg'
import svgAstronaut from '../assets/404/astronaut.svg'
import bgPurple from '../assets/404/bg_purple.png'
import overlayStars from '../assets/404/overlay_stars.svg'
import { t } from '../i18n'
import { useTabStore, matchPath } from '@/store/tab'
import { useAppStore } from '@/store/app'

const stars = [
	{ top: '80%', left: '25%', delay: '1s' },
	{ top: '20%', left: '40%', delay: '3s' },
	{ top: '25%', left: '25%', delay: '5s' },
	{ top: '75%', left: '80%', delay: '7s' },
	{ top: '90%', left: '50%', delay: '9s' },
]

const route = useRoute()
const router = useRouter()

const close = () => {
	if (route.meta?.layout) {
		const tabStore = useTabStore()
		const appStore = useAppStore()
		const app = appStore.isMicro(route.name as string) ? route.name : 'main'
		tabStore.delete({
			app,
			path: matchPath(route.path),
		})
	}
	router.replace('/')
}
</script>

<style>
.not-found-close:hover {
	animation: not-found-shake 0.3s linear infinite both;
}

@keyframes not-found-shake {
	0% {
		transform: translate(0);
	}
	20% {
		transform: translate(-2px, 2px);
	}
	40% {
		transform: translate(-2px, -2px);
	}
	60% {
		transform: translate(2px, 2px);
	}
	80% {
		transform: translate(2px, -2px);
	}
	100% {
		transform: translate(0);
	}
}

@keyframes not-found-rocket {
	100% {
		transform: translate(62.5vw, -55.5vh);
	}
}

@keyframes not-found-earth {
	100% {
		transform: rotate(-360deg);
	}
}

@keyframes not-found-astronaut {
	100% {
		transform: translate(-8.35vw, -15vh);
	}
}

@keyframes not-found-astronaut-spin {
	100% {
		transform: rotate(-720deg);
	}
}

@keyframes not-found-star {
	40% {
		opacity: 0.3;
	}
	90%,
	100% {
		border-radius: 999999px;
		opacity: 1;
		transform: scale(1.2);
	}
}
</style>
