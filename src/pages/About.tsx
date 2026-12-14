'use client';

import { motion } from 'framer-motion';
import { Code2, Briefcase, GraduationCap, Award, Users } from 'lucide-react';
import { ScrollAnimation } from '@/components/ScrollAnimation';
import {EagleScout} from '@/components/TechLogos';

const About = () => {
	const achievements = [
		{
			icon: <Briefcase className="w-6 h-6" />,
			title: "3+ Years",
			description: "Of professional work experience"
		},
		{
			icon: <GraduationCap className="w-6 h-6" />,
			title: "2+ Research Internships",
			description: "For NASA & The University of Iowa"
		},
		{
			icon: <Briefcase />,
			title: "Eagle Scout",
			description: "Earned in 2017"
		}
	];

	return (
		<div className="min-h-screen pt-20 px-4 max-w-4xl mx-auto pb-20">
			<ScrollAnimation>
				<motion.h2 className="text-4xl font-bold mb-8 gradient-text">
					About Me
				</motion.h2>
			</ScrollAnimation>
			<div className="grid md:grid-cols-2 gap-8">
				<ScrollAnimation>
					<div className="aspect-square overflow-hidden rounded-2xl">
						<img
							src="/profile/profile.jpg"
							alt="Maximelio Finch"
							className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
						/>
					</div>
				</ScrollAnimation>

				<ScrollAnimation className="space-y-6">
					<div className="space-y-4">
						<p className="text-gray-300 leading-relaxed">
							I’m an Embedded Software Engineer at John Deere, based in Des Moines, IA, with a B.S.E. in Electrical Engineering from the University of Iowa. I build robotics software, focused on real-time C++, embedded systems, and multi-sensor fusion.
						</p>
						<p className="text-gray-300 leading-relaxed">
							At work and in my own projects, I design, integrate, and test robotic systems built for performance, reliability, and real-time response.
						</p>
					</div>

					<ScrollAnimation>
						<div className="flex justify-start space-x-4">

							<a
								href="/skills"
								className="px-6 py-3 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-colors"
							>
								My Skills
							</a>
						</div>
					</ScrollAnimation>
				</ScrollAnimation>
			</div>

			<ScrollAnimation>
				<div className="mt-16">
					<h3 className="text-2xl font-semibold mb-8 gradient-text">Achievements</h3>
					<div className="grid md:grid-cols-3 gap-6">
						{achievements.map((achievement, index) => (
							<ScrollAnimation key={achievement.title}>
								<div className="bg-white/5 p-6 rounded-xl backdrop-blur-sm">
									<div className="text-white mb-4">{achievement.icon}</div>
									<h4 className="text-xl font-semibold mb-2">{achievement.title}</h4>
									<p className="text-gray-400">{achievement.description}</p>
								</div>
							</ScrollAnimation>
						))}
					</div>
				</div>
			</ScrollAnimation>
		</div>
	);
};

export default About;