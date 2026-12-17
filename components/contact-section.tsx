"use client"

import { Mail, Phone, MapPin, Clock, Linkedin, Github, Instagram, MessageCircle, Download } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"

export function ContactSection() {
  // A função handleDownloadCV não é mais necessária

  return (
    <section id="contato" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Vamos transformar sua ideia em um software comercial?</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Se você procura um desenvolvedor full stack estruturado para tirar seu projeto do papel ou deseja construir um sistema sob medida para sua empresa, será um prazer conversar.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="bg-card border-border min-w-0">
              <CardHeader>
                <CardTitle className="text-xl">Informações de Contato</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <a
                      href="mailto:mouratalysson3@gmail.com"
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      mouratalysson3@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Telefone</p>
                    <a href="tel:+5535988224017" className="text-foreground hover:text-primary transition-colors">
                      +55 35 98822-4017
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Localização</p>
                    <p className="text-foreground">Alfenas, MG - Brasil</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Fuso Horário</p>
                    <p className="text-foreground">GMT-3 (Brasília)</p>
                  </div>
                </div>

                <div className="pt-4">
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white" asChild>
                    <a href="https://wa.me/5535988224017" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Conversar no WhatsApp
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border min-w-0">
              <CardHeader>
                <CardTitle className="text-xl">Redes Sociais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors group"
                >
                  <Linkedin className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-sm text-muted-foreground">LinkedIn</p>
                    <p className="text-foreground break-all group-hover:text-primary transition-colors">/talysson-moura-0231b5262</p>
                  </div>
                </a>

                <a
                  href="https://github.com/Talysson19"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors group"
                >
                  <Github className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-sm text-muted-foreground">GitHub</p>
                    <p className="text-foreground break-all group-hover:text-primary transition-colors">/Talysson19</p>
                  </div>
                </a>

                <a
                  href="https://instagram.com/talyssonmoura04"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors group"
                >
                  <Instagram className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-sm text-muted-foreground">Instagram</p>
                    <p className="text-foreground break-all group-hover:text-primary transition-colors">@talyssonmoura04</p>
                  </div>
                </a>

                <a
                  href="mailto:mouratalysson3@gmail.com"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors group"
                >
                  <Mail className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-foreground break-all group-hover:text-primary transition-colors">
                      mouratalysson3@gmail.com
                    </p>
                  </div>
                </a>

                <div className="pt-4">
                  {/* TODO: substituir public/CV-TalyssonMoura.pdf pela versão nova do currículo */}
                  <a href={site.cv} download>
                    <Button
                      variant="outline"
                      className="w-full border-border hover:bg-secondary bg-transparent"
                    >
                      <Download className="mr-2 h-5 w-5" />
                      Baixar CV (PDF)
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}