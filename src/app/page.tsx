"use client"

import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { useLoader } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Instagram, Linkedin, Youtube, ChevronLeft, ChevronRight, Music, Search, Calendar } from 'lucide-react'
import { useToast } from "@/components/ui/useToast"


const PhoneModel = () => {
  interface GLTFResult {
    scene: THREE.Group; // O tipo para a cena carregada
    animations: THREE.AnimationClip[]; // O tipo para as animações carregadas, se houver
  }
  // Tipando o gltf como GLTF
  const gltf = useLoader(GLTFLoader, '/assets/gltf/phone.glb') as GLTFResult;
  const meshRef = useRef<THREE.Mesh | null>(null);

  console.log("Modelo GLTF carregado:", gltf);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005
    }
  })

  return (
    <primitive
      object={gltf.scene}
      scale={[2.5, 3.5, 2.5]}
      position={[0, -1, 0]}
      ref={meshRef}
    />
  );
};

const artists = [
  { name: 'Rock Band', image: '/placeholder.svg?height=300&width=400' },
  { name: 'Jazz Ensemble', image: '/placeholder.svg?height=300&width=400' },
  { name: 'Pop Singer', image: '/placeholder.svg?height=300&width=400' },
  { name: 'Classical Quartet', image: '/placeholder.svg?height=300&width=400' },
  { name: 'DJ', image: '/placeholder.svg?height=300&width=400' },
]

export default function ShowShopLandingPage() {
  const { scrollY } = useScroll()
  const headerBgOpacity = useTransform(scrollY, [0, 100], [0, 0.9])
  const [currentArtist, setCurrentArtist] = useState(0)
  const { addToast, ToastContainer } = useToast()

  const nextArtist = () => {
    setCurrentArtist((prev) => (prev + 1) % artists.length)
  }

  const prevArtist = () => {
    setCurrentArtist((prev) => (prev - 1 + artists.length) % artists.length)
  }

  const handleDownload = () => {
    addToast("Coming Soon! The Show Shop app will be available for download soon.");
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-4 py-4 flex justify-between items-center transition-all duration-300"
        style={{
          backgroundColor: headerBgOpacity }}
      >
        <div className="text-2xl font-bold text-white">Show Shop</div>
        <nav className="hidden md:flex space-x-4">
          <a href="#benefits" className="text-white hover:text-blue-300 transition-colors">Benefícios</a>
          <a href="#musicians" className="text-white hover:text-blue-300 transition-colors">Músicos</a>
          <a href="#gallery" className="text-white hover:text-blue-300 transition-colors">Galeria</a>
        </nav>
        <Button onClick={handleDownload} variant="outline" className="bg-blue-500 text-white hover:bg-blue-600">
          Baixe agora
        </Button>
      </motion.header>

      <main>
        <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 p-4">
          <div className="container mx-auto flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 text-white mb-8 md:mb-0">
              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                <span className="text-blue-300">Descubra</span> talentos únicos
              </h1>
              <p className="text-xl mb-8">
                Seja qual for o estilo ou ocasião, temos o som certo para você!
              </p>
              <Button onClick={handleDownload} size="lg" className="bg-white text-blue-500 hover:bg-blue-100">
                Comece agora
              </Button>
            </div>
            <div className="md:w-1/2 h-[400px]">
              <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 13]} />
                <ambientLight intensity={1.5} />
                <directionalLight position={[10, 10, 10]} intensity={0.7} /> {/* Luz direcional */}
                {/* <pointLight position={[10, 10, 10]} /> */}
                <PhoneModel />
                <OrbitControls enableZoom={false} />
              </Canvas>
            </div>
          </div>
        </section>

        <section id="musicians" className="py-16 bg-gray-100">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Artistas em Destaque</h2>
            <div className="relative overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.div
                  key={currentArtist}
                  className="flex"
                  initial={{ opacity: 0, x: 300 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -300 }}
                  transition={{ duration: 0.5 }}
                >
                  {[0, 1, 2].map((offset) => {
                    const index = (currentArtist + offset) % artists.length
                    const artist = artists[index]
                    return (
                      <Card key={index} className="w-full md:w-1/3 flex-shrink-0 mx-2">
                        <CardContent className="p-0 relative">
                          <img src={artist.image} alt={artist.name} className="w-full h-48 object-cover" />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                            <h3 className="text-white text-xl font-semibold">{artist.name}</h3>
                            <div className="flex space-x-2 mt-2">
                              <Instagram className="text-white" size={20} />
                              <Linkedin className="text-white" size={20} />
                              <Youtube className="text-white" size={20} />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </motion.div>
              </AnimatePresence>
              <Button onClick={prevArtist} className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-blue-500 text-white">
                <ChevronLeft />
              </Button>
              <Button onClick={nextArtist} className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-blue-500 text-white">
                <ChevronRight />
              </Button>
            </div>
          </div>
        </section>

        <section id="benefits" className="py-16">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Recursos Principais</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                className="bg-white p-6 rounded-lg shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Music className="text-blue-500 w-12 h-12 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Ampla Variedade de Talentos</h3>
                <p>Encontre o artista perfeito para qualquer ocasião, de bandas de casamento a DJs de festa.</p>
              </motion.div>
              <motion.div
                className="bg-white p-6 rounded-lg shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Search className="text-blue-500 w-12 h-12 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Busca Avançada</h3>
                <p>Filtre por gênero, preço, localização e disponibilidade para encontrar o talento ideal.</p>
              </motion.div>
              <motion.div
                className="bg-white p-6 rounded-lg shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Calendar className="text-blue-500 w-12 h-12 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Agendamento Fácil</h3>
                <p>Agende shows e eventos diretamente pelo aplicativo, sem complicações.</p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Fique por Dentro</h2>
            <form className="max-w-md mx-auto">
              <div className="mb-4">
                <Label htmlFor="name">Nome</Label>
                <Input id="name" placeholder="Seu nome" />
              </div>
              <div className="mb-4">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="seu@email.com" />
              </div>
              <div className="mb-4">
                <Label htmlFor="phone">Telefone</Label>
                <Input id="phone" type="tel" placeholder="(00) 00000-0000" />
              </div>
              <Button type="submit" className="w-full bg-blue-500 text-white hover:bg-blue-600">
                Inscrever-se
              </Button>
            </form>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-br from-blue-500 to-purple-600 text-white">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Pronto para Começar?</h2>
            <p className="mb-8">Baixe o Show Shop agora e descubra talentos incríveis!</p>
            <Button onClick={handleDownload} size="lg" className="bg-white text-blue-500 hover:bg-blue-100">
              Baixar Agora
            </Button>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p>&copy; 2023 Show Shop. Todos os direitos reservados.</p>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-300 transition-colors">
              <Instagram />
            </a>
            <a href="#" className="hover:text-blue-300 transition-colors">
              <Linkedin />
            </a>
            <a href="#" className="hover:text-blue-300 transition-colors">
              <Youtube />
            </a>
          </div>
          <div className="mt-4 md:mt-0">
            <a href="#" className="hover:text-blue-300 transition-colors mr-4">Termos de Serviço</a>
            <a href="#" className="hover:text-blue-300 transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  )
}