package service

import (
	attribute "dfclient/gen/api/attribute"
	card "dfclient/gen/api/card"
	category "dfclient/gen/api/category"
	comment "dfclient/gen/api/comment"
	complited "dfclient/gen/api/complited"
	tag "dfclient/gen/api/tag"
	user "dfclient/gen/api/user"
	"dfclient/pkg/model"
)

func cardToModel(c *card.Card) model.Card {
	if c == nil {
		return model.Card{}
	}
	out := model.Card{
		IdType:        model.IdType{Id: int(c.GetId())},
		CategoryId:    int(c.GetCategoryId()),
		SubCategoryId: int(c.GetSubCategoryId()),
		AuthorId:      int(c.GetAuthorId()),
		Name:          c.GetName(),
		SubTitle:      c.GetSubtitle(),
		Description:   c.GetDescription(),
		Label:         c.GetLabel(),
		Gallery:       c.GetGallery(),
		Attributes:    c.GetAttributes(),
	}
	if ts := c.GetCreatedAt(); ts != nil {
		out.CreatedAt = ts.AsTime()
	}
	if ts := c.GetUpdatedAt(); ts != nil {
		out.UpdatedAt = ts.AsTime()
	}
	if cat := c.GetCategory(); cat != nil {
		m := categoryToModel(cat)
		out.Category = &m
	}
	if sub := c.GetSubCategory(); sub != nil {
		m := subCategoryToModel(sub)
		out.SubCategory = &m
	}
	if author := c.GetAuthor(); author != nil {
		m := publicUserToModel(author)
		out.Author = &m
	}
	if tags := c.GetTags(); len(tags) > 0 {
		out.Tags = make([]model.Tag, 0, len(tags))
		for _, t := range tags {
			out.Tags = append(out.Tags, tagToModel(t))
		}
	}
	if related := c.GetRelated(); len(related) > 0 {
		out.Related = make([]model.Card, 0, len(related))
		for _, r := range related {
			out.Related = append(out.Related, cardToModel(r))
		}
	}
	if comments := c.GetComments(); len(comments) > 0 {
		out.Comments = make([]model.Comment, 0, len(comments))
		for _, cm := range comments {
			out.Comments = append(out.Comments, commentToModel(cm))
		}
	}
	if patterns := c.GetComplitedAttributePatterns(); len(patterns) > 0 {
		out.ComplitedAttributePatterns = make([]model.ComplitedAttributePattern, 0, len(patterns))
		for _, p := range patterns {
			out.ComplitedAttributePatterns = append(out.ComplitedAttributePatterns, complitedToModel(p))
		}
	}
	return out
}

func complitedToModel(p *complited.ComplitedAttributePattern) model.ComplitedAttributePattern {
	if p == nil {
		return model.ComplitedAttributePattern{}
	}
	out := model.ComplitedAttributePattern{
		IdType:             model.IdType{Id: int(p.GetId())},
		AttributePatternId: int(p.GetAttributePatternId()),
		Attributes:         p.GetAttributes(),
	}
	if ts := p.GetCreatedAt(); ts != nil {
		out.CreatedAt = ts.AsTime()
	}
	if ts := p.GetUpdatedAt(); ts != nil {
		out.UpdatedAt = ts.AsTime()
	}
	if ap := p.GetAttributePattern(); ap != nil {
		m := attributePatternToModel(ap)
		out.AttributePattern = &m
	}
	return out
}

func commentToModel(c *comment.Comment) model.Comment {
	if c == nil {
		return model.Comment{}
	}
	out := model.Comment{
		IdType:   model.IdType{Id: int(c.GetId())},
		CardId:   int(c.GetCardId()),
		AuthorId: int(c.GetAuthorId()),
		Message:  c.GetMessage(),
		Files:    c.GetFiles(),
	}
	if ts := c.GetCreatedAt(); ts != nil {
		out.CreatedAt = ts.AsTime()
	}
	if ts := c.GetUpdatedAt(); ts != nil {
		out.UpdatedAt = ts.AsTime()
	}
	if a := c.GetAuthor(); a != nil {
		m := publicUserToModel(a)
		out.Author = &m
	}
	return out
}

func tagToModel(t *tag.Tag) model.Tag {
	if t == nil {
		return model.Tag{}
	}
	return model.Tag{IdType: model.IdType{Id: int(t.GetId())}, Name: t.GetName()}
}

func categoryToModel(c *category.Category) model.Category {
	if c == nil {
		return model.Category{}
	}
	out := model.Category{
		IdType: model.IdType{Id: int(c.GetId())},
		Name:   c.GetName(),
	}
	if c.AttributePatternId != nil {
		id := int(c.GetAttributePatternId())
		out.AttributePatternId = &id
	}
	if ap := c.GetAttributePattern(); ap != nil {
		m := attributePatternToModel(ap)
		out.AttributePattern = &m
	}
	if subs := c.GetSubCategories(); len(subs) > 0 {
		out.SubCategories = make([]model.SubCategory, 0, len(subs))
		for _, s := range subs {
			out.SubCategories = append(out.SubCategories, subCategoryToModel(s))
		}
	}
	return out
}

func subCategoryToModel(s *category.SubCategory) model.SubCategory {
	if s == nil {
		return model.SubCategory{}
	}
	return model.SubCategory{
		IdType:     model.IdType{Id: int(s.GetId())},
		Name:       s.GetName(),
		CategoryId: int(s.GetCategoryId()),
	}
}

func userToModel(u *user.User) model.User {
	if u == nil {
		return model.User{}
	}
	return model.User{
		IdType: model.IdType{Id: int(u.GetId())},
		Name:   u.GetName(),
		Email:  u.GetEmail(),
		Bio:    u.GetBio(),
		Role:   u.GetRole(),
	}
}

func publicUserToModel(u *user.PublicUser) model.User {
	if u == nil {
		return model.User{}
	}
	return model.User{
		IdType: model.IdType{Id: int(u.GetId())},
		Name:   u.GetName(),
		Bio:    u.GetBio(),
	}
}

func attributeToModel(a *attribute.Attribute) model.Attribute {
	if a == nil {
		return model.Attribute{}
	}
	return model.Attribute{
		IdType:      model.IdType{Id: int(a.GetId())},
		Name:        a.GetName(),
		FormulaName: a.GetFormulaName(),
		Description: a.GetDescription(),
		Formula:     a.GetFormula(),
	}
}

func attributePatternToModel(ap *attribute.AttributePattern) model.AttributePattern {
	if ap == nil {
		return model.AttributePattern{}
	}
	out := model.AttributePattern{
		IdType: model.IdType{Id: int(ap.GetId())},
		Name:   ap.GetName(),
	}
	if attrs := ap.GetAttributes(); len(attrs) > 0 {
		out.Attributes = make([]model.Attribute, 0, len(attrs))
		for _, a := range attrs {
			out.Attributes = append(out.Attributes, attributeToModel(a))
		}
	}
	return out
}
